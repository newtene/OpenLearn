import { isAbortError } from '@/features/speech/generationQueue.js'
import { resolveAutoLocalSource } from '@/features/speech/engineRegistry.js'

/**
 * Single owner of playback state, sessionId fencing, switch transactions,
 * and audio/native callbacks for OpenLearn Read Aloud.
 *
 * Strictly separates:
 * - preferredSource: saved default ('auto' | 'system' | 'piper' | 'kitten' | 'kokoro' | 'gemini')
 * - activeSource: last successfully activated engine id (or null)
 * - pendingSource: unconfirmed or loading engine id (or null)
 * - transport: 'idle' | 'preparing' | 'playing' | 'paused' | 'ended' | 'failed'
 */

function clampRate(rate) {
  return Math.min(2, Math.max(0.75, Number(rate) || 1))
}

function defaultCreateAudio() {
  if (typeof Audio === 'function') return new Audio()
  return null
}

export function createSpeechController({
  registry,
  createAudio = defaultCreateAudio,
  onStateChange = null,
  onHighlight = null,
  onPrefPersist = null,
  now = () => Date.now(),
  perfNow = () => (typeof performance !== 'undefined' ? performance.now() : Date.now()),
  setTimer = (fn, ms) => setTimeout(fn, ms),
  clearTimer = (id) => clearTimeout(id),
  setIntervalFn = (fn, ms) => setInterval(fn, ms),
  clearIntervalFn = (id) => clearInterval(id),
} = {}) {
  if (!registry) throw new TypeError('createSpeechController requires a registry')

  let sessionId = 0
  let disposed = false
  let audioEl = null
  let currentClipHandle = null
  let elapsedTimerId = null
  let wordOffset = null
  let nativeStartedAt = 0

  // Read the media clock without causing React renders on each animation frame.
  function narrationClock() {
    if (state.transport !== 'playing') return null
    if (state.activeSource === 'system') {
      return { wordOffset, elapsed: (now() - nativeStartedAt) * state.rate / 1000 }
    }
    const duration = audioEl?.duration || currentClipHandle?.duration
    return duration ? { fraction: audioEl.currentTime / duration } : null
  }
  let sleepTimerId = null
  let activeAbortController = null
  let downloadController = null
  let sourceRequest = 0
  let residentHeavyEngineId = null
  let lastStableLocalId = null

  const state = {
    preferredSource: 'auto',
    activeSource: null,
    pendingSource: null,
    transport: 'idle', // idle | preparing | playing | paused | ended | failed
    desiredIntent: 'idle', // idle | playing | paused
    queue: [],
    chunkIndex: 0,
    chunkElapsed: 0,
    lessonId: null,
    mode: 'lesson',
    rate: 1,
    followSpeech: true,
    sleepDeadline: null,
    voiceBySource: {
      system: '',
      piper: 'en_US-amy-low',
      kitten: 'expr-voice-2-f',
      kokoro: 'af_heart',
      gemini: 'Kore',
    },
    geminiModel: 'gemini-3.8-flash-tts',
    probes: {},
    error: null, // { sourceId, message, autoplayBlocked? }
    message: '',
    downloadPrompt: null, // { sourceId, label, approxMb, sizeBytes }
    downloading: false,
    downloadProgress: null,
    downloadError: '',
    lastSwitchLatencyMs: null,
    perfSummary: '',
    endedChapterReady: false,
  }

  function snapshot() {
    return {
      ...state,
      voiceBySource: { ...state.voiceBySource },
      probes: { ...state.probes },
      error: state.error ? { ...state.error } : null,
      downloadPrompt: state.downloadPrompt ? { ...state.downloadPrompt } : null,
      downloadProgress: state.downloadProgress ? { ...state.downloadProgress } : null,
    }
  }

  function emit() {
    if (disposed) return
    if (typeof onStateChange === 'function') {
      onStateChange(snapshot())
    }
  }

  function stopElapsedTimer() {
    if (elapsedTimerId !== null) {
      clearIntervalFn(elapsedTimerId)
      elapsedTimerId = null
    }
  }

  function clearSleepTimer() {
    if (sleepTimerId !== null) {
      clearTimer(sleepTimerId)
      sleepTimerId = null
    }
  }

  function releaseCurrentClip() {
    if (currentClipHandle) {
      try {
        currentClipHandle.release?.()
      } catch {
        // ignore
      }
      currentClipHandle = null
    }
  }

  function detachAndSilenceAudio() {
    if (audioEl) {
      audioEl.onended = null
      audioEl.onerror = null
      audioEl.ontimeupdate = null
      try {
        audioEl.pause()
      } catch {
        // ignore
      }
      try {
        audioEl.src = ''
      } catch {
        // ignore
      }
    }
    releaseCurrentClip()
  }

  function applyAudioRate(el, nextRate) {
    if (!el) return
    const safeRate = clampRate(nextRate)
    el.defaultPlaybackRate = safeRate
    el.playbackRate = safeRate
    if ('preservesPitch' in el) el.preservesPitch = true
    if ('webkitPreservesPitch' in el) el.webkitPreservesPitch = true
    if ('mozPreservesPitch' in el) el.mozPreservesPitch = true
  }

  function ensureAudioElement() {
    if (!audioEl) {
      audioEl = createAudio()
    }
    return audioEl
  }

  function cancelActiveEngineWork(targetId = null) {
    if (activeAbortController) {
      try {
        activeAbortController.abort()
      } catch {
        // ignore
      }
      activeAbortController = null
    }
    if (targetId) {
      registry.get(targetId)?.cancel?.()
    } else {
      for (const eng of registry.listAll()) {
        eng.cancel?.()
      }
    }
  }

  /**
   * Step 3 of switch transaction: increment sessionId BEFORE stopping anything so
   * stale callbacks, promises, errors, and timers are immediately fenced out.
   */
  function fenceAndStop({ preserveSleepDeadline = true } = {}) {
    sessionId += 1
    stopElapsedTimer()
    if (!preserveSleepDeadline) {
      clearSleepTimer()
      state.sleepDeadline = null
    }
    detachAndSilenceAudio()
    cancelActiveEngineWork()
    return sessionId
  }

  function updatePerfSummaryFor(engine) {
    const m = engine?.getMetrics?.()
    if (!m?.backend) {
      state.perfSummary = ''
      return
    }
    const backendLabel =
      m.backend === 'webgpu'
        ? 'WebGPU'
        : m.numThreads > 1
          ? `WASM ${m.numThreads}t`
          : 'WASM'
    const parts = [`${engine.label} ${backendLabel}`]
    if (m.medianRtf !== null) parts.push(`${m.medianRtf}× RT`)
    if (m.sampleCount > 0) parts.push(`buf ${m.lookahead}`)
    state.perfSummary = parts.join(' · ')
  }

  function highlightCurrent() {
    const chunk = state.queue[state.chunkIndex] || null
    onHighlight?.(chunk, state.followSpeech)
  }

  function scheduleSleepDeadline(deadlineMs) {
    clearSleepTimer()
    state.sleepDeadline = deadlineMs || null
    if (!deadlineMs) return
    const remaining = deadlineMs - now()
    if (remaining <= 0) {
      handleSleepExpired()
      return
    }
    sleepTimerId = setTimer(() => {
      sleepTimerId = null
      handleSleepExpired()
    }, remaining)
  }

  function handleSleepExpired() {
    fenceAndStop({ preserveSleepDeadline: false })
    state.desiredIntent = 'paused'
    state.transport = 'paused'
    state.pendingSource = null
    state.message = 'Sleep timer ended.'
    emit()
  }

  function ensureValidVoice(engine, sourceId) {
    const voices = engine.listVoices?.() || []
    if (voices.length === 0) return state.voiceBySource[sourceId] || ''
    const saved = state.voiceBySource[sourceId]
    if (saved && voices.some((v) => v.id === saved || v.voiceURI === saved)) {
      return saved
    }
    // Native system voices allow '' for browser default
    if (engine.kind === 'native' && !saved) return ''
    const fallbackId = voices[0].id
    state.voiceBySource[sourceId] = fallbackId
    if (saved) {
      state.message = `Saved ${engine.label} voice unavailable — using ${voices[0].label}.`
    }
    return fallbackId
  }

  async function enforceSingleHeavyResident(nextEngine) {
    if (!nextEngine?.isHeavy) return
    if (residentHeavyEngineId && residentHeavyEngineId !== nextEngine.id) {
      const prev = registry.get(residentHeavyEngineId)
      try {
        prev?.dispose?.()
      } catch {
        // ignore dispose errors
      }
      residentHeavyEngineId = null
    }
    residentHeavyEngineId = nextEngine.id
  }

  function captureCheckpoint() {
    const chunk = state.queue[state.chunkIndex] || null
    return {
      lessonId: state.lessonId,
      queue: state.queue,
      chunkIndex: state.chunkIndex,
      chunkId: chunk?.chunkId ?? state.chunkIndex,
      blockId: chunk?.blockId ?? null,
      mode: state.mode,
      rate: state.rate,
      followSpeech: state.followSpeech,
      sleepDeadline: state.sleepDeadline,
      desiredIntent: state.desiredIntent,
      previousSource: state.activeSource,
    }
  }

  function restoreCheckpoint(cp) {
    if (!cp) return
    state.chunkIndex = Math.max(0, Math.min(Math.max(0, state.queue.length - 1), cp.chunkIndex))
    state.chunkElapsed = 0
  }

  /**
   * Core playback launcher for a fenced sessionId and validated engine.
   */
  async function playFromChunk(engine, idx, mySession, { switchStartedAt = null } = {}) {
    if (disposed || mySession !== sessionId) return

    if (!state.queue.length || idx < 0 || idx >= state.queue.length) {
      stopElapsedTimer()
      detachAndSilenceAudio()
      state.transport = 'ended'
      state.desiredIntent = 'idle'
      state.endedChapterReady = state.mode === 'chapter'
      if (state.endedChapterReady) state.message = 'End of lesson reached.'
      onHighlight?.(null, false)
      emit()
      return
    }

    state.chunkIndex = idx
    state.chunkElapsed = 0
    state.endedChapterReady = false
    state.error = null
    state.transport = 'preparing'
    state.desiredIntent = 'playing'
    highlightCurrent()
    emit()

    const chunk = state.queue[idx]
    const voiceId = ensureValidVoice(engine, engine.id)

    if (engine.kind === 'native') {
      const voices = engine.listVoices?.() || []
      if (voices.length === 0) {
        if (mySession !== sessionId) return
        state.transport = 'failed'
        state.desiredIntent = 'idle'
        state.error = {
          sourceId: engine.id,
          message: `No local ${engine.label} voices available on this device.`,
        }
        emit()
        return
      }

      state.activeSource = engine.id
      state.pendingSource = null
      if (engine.isLocal !== false) lastStableLocalId = engine.id
      state.transport = 'playing'
      state.perfSummary = ''
      if (switchStartedAt !== null) {
        state.lastSwitchLatencyMs = Math.round(perfNow() - switchStartedAt)
      }
      emit()

      const startedAt = now()
      nativeStartedAt = startedAt
      wordOffset = null
      stopElapsedTimer()
      elapsedTimerId = setIntervalFn(() => {
        if (mySession === sessionId && state.transport === 'playing') {
          state.chunkElapsed = (now() - startedAt) / 1000
          emit()
        }
      }, 250)

      engine.speak({
        text: chunk.text,
        voiceURI: voiceId,
        rate: clampRate(state.rate),
        onBoundary: offset => {
          if (!disposed && mySession === sessionId && state.queue[state.chunkIndex] === chunk) {
            wordOffset = offset
          }
        },
        onEnd: () => {
          if (disposed || mySession !== sessionId) return
          stopElapsedTimer()
          playFromChunk(engine, idx + 1, mySession)
        },
        onError: (err) => {
          if (disposed || mySession !== sessionId) return
          stopElapsedTimer()
          if (err?.error === 'canceled' || err?.error === 'interrupted') return
          state.transport = 'failed'
          state.error = {
            sourceId: engine.id,
            message: `${engine.label} speech stopped. Retry or choose another source.`,
          }
          emit()
        },
      })
      return
    }

    // Clip engine (Kokoro, Piper, Kitten, Gemini)
    const abortCtrl = new AbortController()
    activeAbortController = abortCtrl

    try {
      await enforceSingleHeavyResident(engine)
      if (disposed || mySession !== sessionId) return

      await engine.prepare({ voiceId, signal: abortCtrl.signal })
      if (disposed || mySession !== sessionId) return
      updatePerfSummaryFor(engine)

      const clip = await engine.synthesize({
        text: chunk.text,
        voiceId,
        model: state.geminiModel,
        sessionId: mySession,
        priority: 'foreground',
        signal: abortCtrl.signal,
      })

      if (disposed || mySession !== sessionId) {
        clip?.release?.()
        return
      }

      if (activeAbortController === abortCtrl) activeAbortController = null

      const el = ensureAudioElement()
      if (!el) {
        clip?.release?.()
        throw new Error('Audio playback is unavailable in this environment.')
      }

      detachAndSilenceAudio()
      currentClipHandle = clip
      el.src = clip.url
      applyAudioRate(el, state.rate)

      el.ontimeupdate = () => {
        if (disposed || currentClipHandle !== clip || state.transport === 'paused') return
        const currentRate = el.playbackRate || 1
        state.chunkElapsed = (el.currentTime || 0) / currentRate
        emit()
      }
      el.onended = () => {
        if (disposed || currentClipHandle !== clip || state.transport === 'paused') return
        releaseCurrentClip()
        playFromChunk(engine, idx + 1, sessionId)
      }
      el.onerror = () => {
        if (disposed || currentClipHandle !== clip || state.transport === 'paused') return
        releaseCurrentClip()
        state.transport = 'failed'
        state.error = {
          sourceId: engine.id,
          message: `Audio playback failed on ${engine.label}. Retry or choose another source.`,
        }
        emit()
      }

      // Commit source once usable audio is ready
      state.activeSource = engine.id
      state.pendingSource = null
      if (engine.isLocal !== false) lastStableLocalId = engine.id
      updatePerfSummaryFor(engine)

      try {
        await el.play()
      } catch (playErr) {
        if (disposed || mySession !== sessionId) return
        // Autoplay blocked: keep checkpoint & audio ready for one-tap resume
        state.transport = 'paused'
        state.desiredIntent = 'paused'
        state.error = {
          sourceId: engine.id,
          autoplayBlocked: true,
          message: 'Tap to resume playback.',
        }
        emit()
        void playErr
        return
      }

      if (disposed || mySession !== sessionId) return
      if (switchStartedAt !== null) {
        const latencyMs = Math.round(perfNow() - switchStartedAt)
        state.lastSwitchLatencyMs = latencyMs
        engine.recordFirstAudio?.(latencyMs)
      }
      state.transport = 'playing'
      emit()

      // Prefetch upcoming chunks ONLY after foreground playback has started
      engine.prefetchWindow?.(state.queue, idx, {
        voiceId,
        model: state.geminiModel,
      })
    } catch (err) {
      if (disposed || mySession !== sessionId || isAbortError(err)) return
      if (activeAbortController === abortCtrl) activeAbortController = null
      state.pendingSource = null
      state.transport = 'failed'
      state.error = {
        sourceId: engine.id,
        message: `${engine.label} couldn't start: ${err?.message || 'Unknown error'}`,
      }
      emit()
    }
  }

  /**
   * Public API
   */
  async function initSession({
    preferredSource = 'auto',
    voiceBySource = null,
    geminiModel = null,
    rate = 1,
    followSpeech = true,
    lessonId = null,
    queue = [],
    mode = 'lesson',
  } = {}) {
    sourceRequest += 1
    cancelDownloadPrompt({ notify: false })
    const mySession = fenceAndStop({ preserveSleepDeadline: false })
    state.preferredSource = preferredSource || 'auto'
    state.rate = clampRate(rate)
    state.followSpeech = followSpeech !== false
    state.lessonId = lessonId
    state.queue = Array.isArray(queue) ? queue : []
    state.chunkIndex = 0
    state.chunkElapsed = 0
    state.mode = mode || 'lesson'
    state.error = null
    state.message = ''
    if (voiceBySource) {
      state.voiceBySource = { ...state.voiceBySource, ...voiceBySource }
    }
    if (geminiModel) state.geminiModel = geminiModel

    const probes = await registry.probeAll()
    if (disposed || mySession !== sessionId) return snapshot()
    state.probes = probes

    const preferredProbe = probes[state.preferredSource]
    state.activeSource = preferredProbe?.installed && preferredProbe.supported !== false
      ? state.preferredSource
      : resolveAutoLocalSource(probes, { lastStableLocalId })
    state.pendingSource = null
    state.transport = 'idle'
    state.desiredIntent = 'idle'
    emit()
    return snapshot()
  }

  function setQueue(nextQueue, { lessonId = state.lessonId } = {}) {
    const list = Array.isArray(nextQueue) ? nextQueue : []
    if (lessonId !== state.lessonId) {
      fenceAndStop({ preserveSleepDeadline: false })
      state.lessonId = lessonId
      state.chunkIndex = 0
      state.chunkElapsed = 0
      state.transport = 'idle'
      state.desiredIntent = 'idle'
    }
    state.queue = list
    emit()
  }

  // A change in math verbosity can split or remove chunks. Anchor by DOM
  // element so standalone displays need no changes to saved reader positions.
  function replaceNarration(list) {
    if (state.pendingSource) return
    const current = state.queue[state.chunkIndex]
    const remaining = new Set(list.map(c => c.element))
    const next = state.queue.slice(state.chunkIndex).find(c => remaining.has(c.element))
    const first = list.findIndex(c => c.element === next?.element)
    const same = list.findIndex(c => c.element === current?.element && c.text === current?.text)
    const resume = state.desiredIntent === 'playing'
    fenceAndStop()
    state.queue = list
    state.chunkElapsed = 0
    state.chunkIndex = same >= 0 ? same : Math.max(0, first)
    if (!list.length || (current && !next)) {
      state.transport = 'ended'
      state.desiredIntent = 'idle'
      onHighlight?.(null, false)
    } else if (resume) {
      play(state.chunkIndex)
      return
    } else if (state.transport === 'paused') {
      highlightCurrent()
    }
    emit()
  }

  function setMode(nextMode) {
    state.mode = nextMode === 'chapter' ? 'chapter' : 'lesson'
    emit()
  }

  function setFollowSpeech(follow) {
    state.followSpeech = Boolean(follow)
    emit()
  }

  function setRate(nextRate) {
    const safeRate = clampRate(nextRate)
    state.rate = safeRate
    const engine = state.activeSource ? registry.get(state.activeSource) : null
    if (engine?.kind === 'clip' && audioEl) {
      applyAudioRate(audioEl, safeRate)
      emit()
      return
    }
    if (engine?.kind === 'native' && state.transport === 'playing') {
      const mySession = fenceAndStop()
      playFromChunk(engine, state.chunkIndex, mySession)
      return
    }
    emit()
  }

  async function setVoice(sourceId, voiceId, { persist = true } = {}) {
    if (!sourceId || !registry.has(sourceId)) return { ok: false, reason: 'unknown_source' }
    const engine = registry.get(sourceId)
    const voices = engine.listVoices?.() || []
    const voiceMeta = voices.find((v) => v.id === voiceId || v.voiceURI === voiceId)

    // For engines where each voice/quality tier is its own downloadable pack (e.g., Piper),
    // probe FIRST and show the download prompt without interrupting current audio.
    if (voiceMeta?.perVoicePack && typeof engine.probe === 'function') {
      const request = ++sourceRequest
      let probe
      try {
        probe = await engine.probe(voiceId)
      } catch (err) {
        probe = { supported: false, installed: false, reason: err?.message || 'Probe failed' }
      }
      if (disposed || request !== sourceRequest) return { ok: false, reason: 'superseded' }

      if (probe.supported === false) {
        state.error = {
          sourceId,
          message: probe.reason || `${engine.label} voice is unavailable on this device.`,
        }
        emit()
        return { ok: false, reason: 'unsupported' }
      }

      if (!probe.installed) {
        const qualityTag = voiceMeta.quality
          ? ` (${voiceMeta.quality[0].toUpperCase()}${voiceMeta.quality.slice(1)})`
          : ''
        state.downloadPrompt = {
          sourceId,
          voiceId,
          label: `${engine.label} · ${voiceMeta.label}${qualityTag}`,
          approxMb: probe.approxMb || voiceMeta.approxMb || 0,
          sizeBytes: probe.sizeBytes || 0,
          makeDefault: false,
        }
        state.downloadError = ''
        emit()
        return { ok: false, needsInstall: true, sourceId, voiceId, probe }
      }
    }

    state.voiceBySource[sourceId] = voiceId
    if (persist) {
      const prefKeyMap = {
        system: 'voiceURI',
        piper: 'piperVoice',
        kitten: 'kittenVoice',
        kokoro: 'kokoroVoice',
        gemini: 'geminiVoice',
      }
      const prefKey = prefKeyMap[sourceId]
      if (prefKey) onPrefPersist?.(prefKey, voiceId)
    }

    const isActive = state.activeSource === sourceId
    if (!isActive) {
      emit()
      return { ok: true, sourceId, voiceId }
    }
    // Voice change while paused MUST stay silent
    if (state.transport === 'paused' || state.transport === 'idle' || state.transport === 'ended') {
      detachAndSilenceAudio()
      emit()
      return { ok: true, sourceId, voiceId }
    }
    if (state.transport === 'playing' || state.transport === 'preparing') {
      const mySession = fenceAndStop()
      playFromChunk(engine, state.chunkIndex, mySession)
    }
    return { ok: true, sourceId, voiceId }
  }

  function setGeminiModel(model) {
    if (model) state.geminiModel = model
    emit()
  }

  function setSleepTimer(durationMs) {
    if (!durationMs || durationMs <= 0) {
      clearSleepTimer()
      state.sleepDeadline = null
      emit()
      return
    }
    scheduleSleepDeadline(now() + durationMs)
    emit()
  }

  async function refreshProbes() {
    const probes = await registry.probeAll()
    if (disposed) return probes
    state.probes = probes
    emit()
    return probes
  }

  /**
   * Core Switch Transaction (speech-plan.md section 1).
   * - Never interrupts current audio if a missing pack needs download confirmation first.
   * - Captures checkpoint, fences sessionId before stopping, enforces single heavy worker,
   *   and keeps reading position across all engine transitions.
   */
  async function selectSource(requestedId, { makeDefault = false, voiceId = null } = {}) {
    if (disposed) return { ok: false, reason: 'disposed' }

    const request = ++sourceRequest
    cancelDownloadPrompt({ notify: false })
    emit()

    let targetId = requestedId
    if (requestedId === 'auto') {
      const probes = await registry.probeAll({ localOnly: true })
      if (disposed || request !== sourceRequest) return { ok: false, reason: 'superseded' }
      state.probes = { ...state.probes, ...probes }
      targetId = resolveAutoLocalSource(probes, { lastStableLocalId })
      if (!targetId) {
        state.error = {
          sourceId: 'auto',
          message: 'No installed local voice is ready yet. Download a voice pack or check system voices.',
        }
        emit()
        return { ok: false, reason: 'no_local_source' }
      }
      if (makeDefault) {
        state.preferredSource = 'auto'
        onPrefPersist?.('speechEngine', 'auto')
      }
    }

    const engine = registry.get(targetId)
    if (!engine) {
      state.error = {
        sourceId: String(targetId),
        message: `Unknown listening source: ${String(targetId)}.`,
      }
      emit()
      return { ok: false, reason: 'unknown_source' }
    }

    if (engine.enabled === false) {
      state.error = {
        sourceId: targetId,
        message: `${engine.label} is disabled in this build.`,
      }
      emit()
      return { ok: false, reason: 'disabled' }
    }

    // Step 1: Selecting the current active source with nothing pending is a no-op
    if (targetId === state.activeSource && !state.pendingSource && !state.error) {
      if (makeDefault && requestedId !== 'auto') {
        state.preferredSource = targetId
        onPrefPersist?.('speechEngine', targetId)
        emit()
      }
      return { ok: true, noop: true, sourceId: targetId }
    }

    // Probe target BEFORE pausing current audio
    if (voiceId) {
      state.voiceBySource[targetId] = voiceId
    }
    const requestedVoiceId = state.voiceBySource[targetId]
    let probe
    try {
      probe = await engine.probe(requestedVoiceId)
    } catch (err) {
      probe = { supported: false, installed: false, reason: err?.message || 'Probe failed' }
    }
    if (disposed || request !== sourceRequest) return { ok: false, reason: 'superseded' }
    state.probes[targetId] = probe

    if (probe.supported === false) {
      state.error = {
        sourceId: targetId,
        message: probe.reason || `${engine.label} is unavailable on this device.`,
      }
      emit()
      return { ok: false, reason: 'unsupported' }
    }

    if (!probe.installed) {
      if (targetId === 'system') {
        state.error = { sourceId: targetId, message: 'No system voices are available in this browser.' }
        emit()
        return { ok: false, reason: 'no_voices' }
      }
      if (!engine.isLocal) {
        state.error = {
          sourceId: targetId,
          message: probe.reason || `Configure ${engine.label} in Settings first.`,
        }
        emit()
        return { ok: false, needsConfig: true, sourceId: targetId }
      }
      const voiceMeta = (engine.listVoices?.() || []).find((v) => v.id === requestedVoiceId)
      const promptLabel =
        voiceMeta?.perVoicePack && voiceMeta.quality
          ? `${engine.label} · ${voiceMeta.label} (${voiceMeta.quality[0].toUpperCase()}${voiceMeta.quality.slice(1)})`
          : engine.label
      // Show download prompt WITHOUT pausing current narration
      state.downloadPrompt = {
        sourceId: targetId,
        voiceId: requestedVoiceId || null,
        label: promptLabel,
        approxMb: probe.approxMb || voiceMeta?.approxMb || 0,
        sizeBytes: probe.sizeBytes || 0,
        makeDefault,
      }
      state.downloadError = ''
      emit()
      return { ok: false, needsInstall: true, sourceId: targetId, voiceId: requestedVoiceId, probe }
    }

    // Step 2: Capture checkpoint (keep original checkpoint if superseding a pending switch)
    const checkpoint = captureCheckpoint()
    const switchStartedAt = perfNow()
    const wasPlaying =
      state.desiredIntent === 'playing' ||
      state.transport === 'playing' ||
      state.transport === 'preparing'
    const wasPaused = state.transport === 'paused' || state.desiredIntent === 'paused'
    const wasEnded = state.transport === 'ended'

    state.error = null
    state.message = ''
    state.pendingSource = targetId

    // Step 3: Increment sessionId BEFORE stopping anything
    const mySession = fenceAndStop({ preserveSleepDeadline: true })

    // Keep chunk position exact (never reset to 0!)
    restoreCheckpoint(checkpoint)

    if (wasPlaying) {
      await playFromChunk(engine, checkpoint.chunkIndex, mySession, { switchStartedAt })
      if (disposed || mySession !== sessionId) return { ok: false, reason: 'superseded' }
      if (state.activeSource === targetId && makeDefault && requestedId !== 'auto') {
        state.preferredSource = targetId
        onPrefPersist?.('speechEngine', targetId)
      }
      emit()
      return { ok: state.activeSource === targetId, sourceId: targetId }
    }

    // Paused, idle, or ended: prepare silently without starting audio.
    if (wasPaused) state.transport = 'preparing'
    emit()

    try {
      const abortCtrl = new AbortController()
      activeAbortController = abortCtrl
      await enforceSingleHeavyResident(engine)
      if (disposed || mySession !== sessionId) return { ok: false, reason: 'superseded' }
      await engine.prepare({
        voiceId: ensureValidVoice(engine, targetId),
        signal: abortCtrl.signal,
      })
      if (disposed || mySession !== sessionId) return { ok: false, reason: 'superseded' }
      if (activeAbortController === abortCtrl) activeAbortController = null

      state.activeSource = targetId
      state.pendingSource = null
      if (engine.isLocal !== false) lastStableLocalId = targetId
      state.transport = wasPaused ? 'paused' : wasEnded ? 'ended' : 'idle'
      state.desiredIntent = wasPaused ? 'paused' : 'idle'
      updatePerfSummaryFor(engine)
      if (makeDefault && requestedId !== 'auto') {
        state.preferredSource = targetId
        onPrefPersist?.('speechEngine', targetId)
      }
      emit()
      return { ok: true, sourceId: targetId }
    } catch (err) {
      if (disposed || mySession !== sessionId || isAbortError(err)) {
        return { ok: false, reason: 'superseded' }
      }
      state.pendingSource = null
      state.transport = 'failed'
      state.error = {
        sourceId: targetId,
        message: `${engine.label} couldn't start: ${err?.message || 'Unknown error'}`,
      }
      emit()
      return { ok: false, reason: 'prepare_failed', error: err }
    }
  }

  function cancelDownloadPrompt({ notify = true } = {}) {
    downloadController?.abort()
    downloadController = null
    state.downloadPrompt = null
    state.downloading = false
    state.downloadProgress = null
    state.downloadError = ''
    if (notify) emit()
  }

  async function confirmDownloadAndSwitch() {
    const prompt = state.downloadPrompt
    const targetVoiceId = prompt?.voiceId || state.voiceBySource[prompt?.sourceId] || null
    const engine = prompt && registry.get(prompt.sourceId)
    if (!engine || state.downloading) return { ok: false }

    const abortCtrl = new AbortController()
    downloadController = abortCtrl
    state.downloading = true
    state.downloadError = ''
    state.downloadProgress = { percent: 2, loaded: 0, total: 0 }
    emit()

    try {
      await engine.install({
        voiceId: targetVoiceId || undefined,
        signal: abortCtrl.signal,
        onProgress: (progress) => {
          if (downloadController !== abortCtrl) return
          state.downloadProgress = progress
          emit()
        },
      })
      if (downloadController !== abortCtrl) return { ok: false, reason: 'cancelled' }
      downloadController = null
    } catch (err) {
      if (downloadController !== abortCtrl) return { ok: false, reason: 'cancelled' }
      downloadController = null
      state.downloading = false
      state.downloadError = err?.message || `Could not download ${engine.label}.`
      emit()
      return { ok: false, reason: 'install_failed' }
    }

    state.downloading = false
    state.downloadProgress = null
    state.downloadPrompt = null
    state.probes[prompt.sourceId] = await engine.probe(targetVoiceId || undefined)
    if (targetVoiceId && state.activeSource === prompt.sourceId) {
      return setVoice(prompt.sourceId, targetVoiceId)
    }
    if (targetVoiceId) {
      state.voiceBySource[prompt.sourceId] = targetVoiceId
      const prefKeyMap = {
        system: 'voiceURI',
        piper: 'piperVoice',
        kitten: 'kittenVoice',
        kokoro: 'kokoroVoice',
        gemini: 'geminiVoice',
      }
      const prefKey = prefKeyMap[prompt.sourceId]
      if (prefKey) onPrefPersist?.(prefKey, targetVoiceId)
    }
    return selectSource(prompt.sourceId, { makeDefault: prompt.makeDefault })
  }

  function play(idxOverride = null) {
    const targetId = state.activeSource
    if (!targetId) {
      state.error = {
        sourceId: null,
        message: 'Choose a listening source first.',
      }
      emit()
      return
    }
    const engine = registry.get(targetId)
    if (!engine) return

    const idx =
      idxOverride !== null && idxOverride >= 0 ? idxOverride : state.chunkIndex

    // Resume in place for paused clip engine when audio handle is still valid
    if (
      idxOverride === null &&
      state.transport === 'paused' &&
      engine.kind === 'clip' &&
      audioEl?.src &&
      currentClipHandle
    ) {
      const mySession = ++sessionId
      state.error = null
      state.desiredIntent = 'playing'
      audioEl
        .play()
        .then(() => {
          if (disposed || mySession !== sessionId) return
          state.transport = 'playing'
          emit()
        })
        .catch(() => {
          if (disposed || mySession !== sessionId) return
          playFromChunk(engine, idx, mySession)
        })
      return
    }

    const mySession = fenceAndStop()
    playFromChunk(engine, idx, mySession)
  }

  function pause() {
    if (state.transport !== 'playing' && state.transport !== 'preparing') return
    sessionId += 1
    stopElapsedTimer()
    state.desiredIntent = 'paused'
    state.transport = 'paused'
    state.pendingSource = null
    const engine = state.activeSource ? registry.get(state.activeSource) : null
    if (engine?.kind === 'clip') {
      cancelActiveEngineWork(engine.id)
      try {
        audioEl?.pause()
      } catch {
        // ignore
      }
    } else if (engine?.kind === 'native') {
      engine.cancel?.()
    }
    emit()
  }

  function togglePlayPause() {
    if (state.transport === 'playing' || state.transport === 'preparing') {
      pause()
      return
    }
    const startIdx = state.transport === 'paused' ? state.chunkIndex : 0
    play(state.transport === 'paused' ? null : startIdx)
  }

  function stop() {
    sourceRequest += 1
    cancelDownloadPrompt({ notify: false })
    fenceAndStop({ preserveSleepDeadline: false })
    state.pendingSource = null
    state.transport = 'idle'
    state.desiredIntent = 'idle'
    state.chunkElapsed = 0
    state.error = null
    state.message = ''
    state.endedChapterReady = false
    onHighlight?.(null, false)
    emit()
  }

  function stepChunk(delta) {
    if (!state.queue.length) return
    const nextIdx = Math.min(state.queue.length - 1, Math.max(0, state.chunkIndex + delta))
    play(nextIdx)
  }

  function seekToChunk(targetIdx) {
    if (!state.queue.length) return
    const clamped = Math.min(state.queue.length - 1, Math.max(0, targetIdx))
    if (state.transport === 'paused') fenceAndStop()
    state.chunkIndex = clamped
    state.chunkElapsed = 0
    highlightCurrent()
    if (state.transport === 'playing' || state.transport === 'preparing' || state.pendingSource) {
      play(clamped)
    } else {
      emit()
    }
  }

  function handleVisibilityHidden() {
    if (state.transport === 'playing' || state.transport === 'preparing') {
      pause()
    }
  }

  function retry() {
    const retryTarget = state.error?.sourceId || state.activeSource
    state.error = null
    if (!retryTarget || !registry.has(retryTarget)) return
    if (retryTarget === state.activeSource) {
      play(state.chunkIndex)
    } else {
      selectSource(retryTarget)
    }
  }

  function returnToPrevious() {
    state.error = null
    state.pendingSource = null
    if (state.activeSource) {
      state.transport = state.desiredIntent === 'paused' ? 'paused' : 'idle'
      emit()
    }
  }

  function dispose() {
    disposed = true
    cancelDownloadPrompt({ notify: false })
    fenceAndStop({ preserveSleepDeadline: false })
    if (residentHeavyEngineId) {
      registry.get(residentHeavyEngineId)?.dispose?.()
      residentHeavyEngineId = null
    }
    audioEl = null
  }

  return {
    getState: snapshot,
    narrationClock,
    initSession,
    setQueue,
    replaceNarration,
    setMode,
    setFollowSpeech,
    setRate,
    setVoice,
    setGeminiModel,
    setSleepTimer,
    refreshProbes,
    selectSource,
    cancelDownloadPrompt,
    confirmDownloadAndSwitch,
    play,
    pause,
    togglePlayPause,
    stop,
    stepChunk,
    seekToChunk,
    handleVisibilityHidden,
    retry,
    returnToPrevious,
    dispose,
  }
}
