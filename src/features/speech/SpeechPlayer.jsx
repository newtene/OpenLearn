import { createEquationReader } from './equationReader.js'
import { followWithInk } from './narrationInk.js'
import EquationModeSelect from './EquationModeSelect.jsx'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  RefreshCw,
  X,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import { createEngineRegistry } from '@/features/speech/engineRegistry.js'
import { createSpeechController } from '@/features/speech/speechController.js'
import { extractArticleSpeechBlocks } from '@/features/speech/extractBlocks.js'
import { buildSpeechQueue } from '@/features/speech/segmenter.js'
import { VoiceDownloadPrompt } from '@/features/speech/VoiceManager.jsx'
import SourcePicker from '@/features/speech/SourcePicker.jsx'
import {
  PIPER_SPEAKERS,
  getPiperQualitiesForSpeaker,
  getPiperVoice,
  resolvePiperVoiceId,
} from '@/features/speech/packs/piper.js'
import { useStudy } from '@/features/store/studyContext.jsx'

const RATES = [0.75, 1, 1.25, 1.5, 2]

function estimateChunkSeconds(text, rate = 1) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length
  const wps = (150 / 60) * Math.min(2, Math.max(0.75, Number(rate) || 1))
  return Math.max(1, words / wps)
}

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function SpeechPlayer({
  lesson,
  articleRef,
  onNextLesson = null,
  onClose,
  adapter: systemAdapterProp = null,
  kokoro: kokoroProp = null,
  gemini: geminiProp = null,
  piper: piperProp = null,
  kitten: kittenProp = null,
  registry: registryProp = null,
}) {
  const { snapshot, dispatch } = useStudy()
  const prefs = snapshot?.preferences || {}

  const registry = useMemo(
    () =>
      registryProp ||
      createEngineRegistry({
        systemAdapter: systemAdapterProp,
        kokoroAdapter: kokoroProp,
        piperAdapter: piperProp,
        kittenAdapter: kittenProp,
        geminiAdapter: geminiProp,
      }),
    [registryProp, systemAdapterProp, kokoroProp, piperProp, kittenProp, geminiProp]
  )

  const reader = useMemo(createEquationReader, [])
  useEffect(() => () => reader.dispose(), [reader])
  const [updatingMath, setUpdatingMath] = useState(false)
  const activeElRef = useRef(null)
  const playerRef = useRef(null)
  const controllerRef = useRef(null)
  const dispatchRef = useRef(dispatch)
  dispatchRef.current = dispatch

  const [ctrlState, setCtrlState] = useState({
    preferredSource: prefs.speechEngine || 'piper',
    activeSource: null,
    pendingSource: null,
    transport: 'idle',
    desiredIntent: 'idle',
    queue: [],
    chunkIndex: 0,
    chunkElapsed: 0,
    lessonId: lesson?.id || null,
    mode: 'lesson',
    rate: prefs.rate || 1,
    followSpeech: prefs.followSpeech !== false,
    voiceBySource: {
      system: prefs.voiceURI || '',
      piper: prefs.piperVoice || 'en_US-amy-low',
      kitten: prefs.kittenVoice || 'expr-voice-2-f',
      kokoro: prefs.kokoroVoice || 'af_heart',
      gemini: prefs.geminiVoice || 'Kore',
    },
    geminiModel: prefs.geminiModel || 'gemini-3.8-flash-tts',
    probes: {},
    error: null,
    message: '',
    downloadPrompt: null,
    downloading: false,
    downloadProgress: null,
    downloadError: '',
    perfSummary: '',
    endedChapterReady: false,
  })
  const [initializing, setInitializing] = useState(true)
  const [, setVoiceListTick] = useState(0)

  const highlightChunk = useCallback((chunk, shouldFollow) => {
    if (activeElRef.current) {
      activeElRef.current.removeAttribute('data-speech-active')
      activeElRef.current = null
    }
    if (chunk?.element) {
      chunk.element.setAttribute('data-speech-active', 'true')
      activeElRef.current = chunk.element
      if (shouldFollow && !chunk.spans?.length) {
        chunk.element.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [])

  // Create exactly one controller per open player
  useEffect(() => {
    const controller = createSpeechController({
      registry,
      onStateChange: (next) => setCtrlState(next),
      onHighlight: (chunk, shouldFollow) => highlightChunk(chunk, shouldFollow),
      onPrefPersist: (key, value) => dispatchRef.current({ type: 'SET_PREFERENCE', key, value }),
    })
    controllerRef.current = controller

    const sysEngine = registry.get('system')
    const unsubVoices = sysEngine?.onVoicesChanged?.(() => {
      controller.refreshProbes()
      setVoiceListTick((t) => t + 1)
    })

    let cancelled = false
    ;(async () => {
      await controller.initSession({
        preferredSource: prefs.speechEngine || 'piper',
        voiceBySource: {
          system: prefs.voiceURI || '',
          piper: prefs.piperVoice || 'en_US-amy-low',
          kitten: prefs.kittenVoice || 'expr-voice-2-f',
          kokoro: prefs.kokoroVoice || 'af_heart',
          gemini: prefs.geminiVoice || 'Kore',
        },
        geminiModel: prefs.geminiModel || 'gemini-3.8-flash-tts',
        rate: prefs.rate || 1,
        followSpeech: prefs.followSpeech !== false,
        lessonId: lesson?.id || null,
        queue: [],
        mode: 'lesson',
      })
      if (!cancelled) setInitializing(false)
    })()

    return () => {
      cancelled = true
      unsubVoices?.()
      controller.dispose()
      controllerRef.current = null
      if (activeElRef.current) {
        activeElRef.current.removeAttribute('data-speech-active')
        activeElRef.current = null
      }
    }
    // Intentionally run once per mounted player session to avoid late init clobbering manual selection
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [registry])

  // Build only the open lesson, after the reader and source are ready.
  // Ignore stale results after navigation or a rapid change of reading style.
  const applied = useRef(null)
  const switching = Boolean(ctrlState.pendingSource)
  useEffect(() => {
    const controller = controllerRef.current
    const article = articleRef?.current
    const mode = prefs.equationMode
    const id = lesson?.id
    if (!controller || initializing || !article || !id || switching) return
    const previous = applied.current
    const sameLesson = previous?.id === id && previous.controller === controller
    if (sameLesson && previous.mode === mode) {
      setUpdatingMath(false)
      return
    }
    if (!sameLesson) controller.setQueue([], { lessonId: id })
    let cancelled = false
    setUpdatingMath(true)
    reader.prepare(article, mode).then(readMath => {
      if (cancelled || controller !== controllerRef.current || article !== articleRef.current) return
      const queue = buildSpeechQueue(extractArticleSpeechBlocks(article, mode, readMath))
      if (sameLesson) controller.replaceNarration(queue)
      else controller.setQueue(queue, { lessonId: id })
      applied.current = { id, controller, mode }
      setUpdatingMath(false)
    })
    return () => { cancelled = true }
  }, [initializing, lesson?.id, articleRef, prefs.equationMode, reader, registry, switching])

  // Pause when tab becomes hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        controllerRef.current?.handleVisibilityHidden()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const queue = ctrlState.queue
  const activeChunk = queue[ctrlState.chunkIndex]
  useEffect(() => {
    if (!ctrlState.followSpeech || ctrlState.transport !== 'playing' || !activeChunk?.element) return
    return followWithInk(activeChunk, controllerRef.current, playerRef.current)
  }, [activeChunk, ctrlState.followSpeech, ctrlState.transport, ctrlState.activeSource])
  const rate = ctrlState.rate
  const durations = useMemo(
    () => queue.map((c) => estimateChunkSeconds(c.text, rate)),
    [queue, rate]
  )
  const totalSeconds = useMemo(
    () => durations.reduce((sum, d) => sum + d, 0),
    [durations]
  )
  const elapsedBeforeCurrent = useMemo(
    () => durations.slice(0, ctrlState.chunkIndex).reduce((sum, d) => sum + d, 0),
    [durations, ctrlState.chunkIndex]
  )
  const currentSeconds = Math.min(totalSeconds, elapsedBeforeCurrent + ctrlState.chunkElapsed)

  const handleTogglePlayPause = () => {
    const controller = controllerRef.current
    if (!controller) return
    if (!ctrlState.queue.length) return
    controller.togglePlayPause()
  }

  const handleSelectSource = (sourceId, opts = {}) => {
    controllerRef.current?.selectSource(sourceId, opts)
  }

  const handleSeek = (event) => {
    if (queue.length === 0 || totalSeconds <= 0) return
    const targetSec = Number(event.target.value)
    let acc = 0
    let targetIdx = 0
    for (let i = 0; i < durations.length; i += 1) {
      if (acc + durations[i] >= targetSec) {
        targetIdx = i
        break
      }
      acc += durations[i]
      targetIdx = i
    }
    controllerRef.current?.seekToChunk(targetIdx)
  }

  const handleVoiceChange = (nextVoice) => {
    const activeId = ctrlState.activeSource
    if (!activeId) return
    // Let controller probe per-voice downloadable packs (e.g., Piper) before persisting
    controllerRef.current?.setVoice(activeId, nextVoice)
  }

  const handleRateChange = (nextRate) => {
    dispatch({ type: 'SET_PREFERENCE', key: 'rate', value: nextRate })
    controllerRef.current?.setRate(nextRate)
  }

  const handleFollowChange = (checked) => {
    dispatch({ type: 'SET_PREFERENCE', key: 'followSpeech', value: checked })
    controllerRef.current?.setFollowSpeech(checked)
  }

  const activeEngine = ctrlState.activeSource ? registry.get(ctrlState.activeSource) : null
  const activeVoices = activeEngine?.listVoices?.() || []
  const activeVoiceValue = ctrlState.activeSource
    ? ctrlState.voiceBySource[ctrlState.activeSource] || ''
    : ''

  if (initializing) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-3 bg-[var(--panel)] p-3">
        <span role="status">Opening player…</span>
        <button type="button" onClick={onClose} aria-label="Cancel narration"><X size={18} /></button>
      </div>
    )
  }

  const prompt = ctrlState.downloadPrompt
  if (prompt) {
    const promptProbe = ctrlState.probes[prompt.sourceId]

    return (
      <VoiceDownloadPrompt
        sourceLabel={prompt.label}
        approxMb={prompt.approxMb}
        downloading={ctrlState.downloading}
        progress={ctrlState.downloadProgress}
        error={ctrlState.downloadError}
        webgpuAvailable={Boolean(promptProbe?.webgpuAvailable)}
        onDownload={() => controllerRef.current?.confirmDownloadAndSwitch()}
        onUseSystem={ctrlState.probes.system?.installed
          ? () => handleSelectSource('system')
          : null}
        onClose={() => controllerRef.current?.cancelDownloadPrompt()}
        sourcePicker={
          <SourcePicker
            alignEnd
            preferredSource={ctrlState.preferredSource}
            activeSource={ctrlState.activeSource}
            pendingSource={ctrlState.pendingSource}
            probes={ctrlState.probes}
            onSelect={handleSelectSource}
          />
        }
      />
    )
  }

  const isBusy = ctrlState.transport === 'preparing' || Boolean(ctrlState.pendingSource)
  const isPlaying = ctrlState.transport === 'playing'

  return (
    <div
      role="region"
      ref={playerRef}
      aria-label="Read aloud player"
      className="fixed bottom-0 left-0 right-0 z-30 bg-[var(--panel)] border-t border-line px-4 py-3 pb-safe no-print"
    >
      <div className="max-w-[1160px] mx-auto space-y-2.5">
        {/* Timeline row: Play | 00:42 [scrubber] 08:30 | Skip | Stop | Close */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={handleTogglePlayPause}
            disabled={!activeEngine || !queue.length || Boolean(ctrlState.pendingSource)}
            aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--text-strong)] text-[var(--canvas)] shrink-0 hover:opacity-90 disabled:opacity-40 transition-opacity"
          >
            {isBusy ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
            )}
          </button>

          <span className="text-xs font-mono text-[var(--text-strong)] tabular-nums w-10 shrink-0">
            {formatTime(currentSeconds)}
          </span>

          <input
            type="range"
            min={0}
            max={Math.max(1, Math.round(totalSeconds))}
            value={Math.min(Math.round(totalSeconds), Math.round(currentSeconds))}
            onChange={handleSeek}
            aria-label="Narration timeline"
            className="flex-1 h-1.5 accent-[var(--accent)] cursor-pointer min-w-[80px]"
          />

          <span className="text-xs font-mono text-[var(--muted)] tabular-nums w-10 text-right shrink-0">
            {formatTime(totalSeconds)}
          </span>

          <div className="hidden sm:flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => controllerRef.current?.stepChunk(-1)}
              disabled={queue.length === 0}
              aria-label="Previous sentence"
              className="p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)] disabled:opacity-40"
            >
              <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => controllerRef.current?.stepChunk(1)}
              disabled={queue.length === 0}
              aria-label="Next sentence"
              className="p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)] disabled:opacity-40"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => controllerRef.current?.stop()}
              aria-label="Stop"
              className="p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)]"
            >
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={() => {
                controllerRef.current?.stop()
                onClose()
              }}
              aria-label="Close player"
              className="p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)] shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Recovery bar when an engine fails or autoplay is blocked */}
        {ctrlState.error && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 border-y border-line py-2 text-xs text-[var(--text-strong)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-[var(--warning)] shrink-0" aria-hidden="true" />
              <span>{ctrlState.error.message}</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => controllerRef.current?.retry()}
                className="px-2.5 py-1 rounded bg-[var(--text-strong)] text-[var(--canvas)] font-medium"
              >
                {ctrlState.error.autoplayBlocked ? 'Tap to resume' : 'Retry'}
              </button>
              {ctrlState.activeSource && !ctrlState.error.autoplayBlocked && (
                <button
                  type="button"
                  onClick={() => controllerRef.current?.returnToPrevious()}
                  className="px-2.5 py-1 rounded hover:bg-hover font-medium"
                >
                  Keep previous
                </button>
              )}
            </div>
          </div>
        )}

        {/* Controls row: Source | Voice | Speed | Read scope | Follow narration */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <SourcePicker
              preferredSource={ctrlState.preferredSource}
              activeSource={ctrlState.activeSource}
              pendingSource={ctrlState.pendingSource}
              probes={ctrlState.probes}
              onSelect={handleSelectSource}
            />

            {activeEngine && activeEngine.id === 'piper' && (() => {
              const currentPiper = getPiperVoice(activeVoiceValue)
              const tiers = getPiperQualitiesForSpeaker(currentPiper.speaker)
              return (
                <>
                  <label className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                    <span>Voice</span>
                    <select
                      aria-label="Piper voice"
                      value={currentPiper.speaker}
                      onChange={(e) =>
                        handleVoiceChange(
                          resolvePiperVoiceId(e.target.value, currentPiper.quality)
                        )
                      }
                      className="h-8 rounded-md border border-line bg-transparent px-2 text-xs font-medium text-[var(--text-strong)]"
                    >
                      {PIPER_SPEAKERS.map((sp) => (
                        <option key={sp.id} value={sp.id}>
                          {sp.label} ({sp.accent === 'UK English' ? 'UK' : 'US'})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                    <span>Quality</span>
                    <select
                      aria-label="Piper voice quality"
                      value={currentPiper.quality}
                      onChange={(e) =>
                        handleVoiceChange(
                          resolvePiperVoiceId(currentPiper.speaker, e.target.value)
                        )
                      }
                      className="h-8 rounded-md border border-line bg-transparent px-2 text-xs font-medium text-[var(--text-strong)]"
                    >
                      {tiers.map((t) => (
                        <option key={t.quality} value={t.quality}>
                          {t.quality[0].toUpperCase() + t.quality.slice(1)} (~{t.approxMb} MB)
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )
            })()}

            {activeEngine && activeEngine.id !== 'piper' && (
              <label className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                <span>Voice</span>
                <select
                  aria-label={`${activeEngine.label} voice`}
                  value={activeVoiceValue}
                  onChange={(e) => handleVoiceChange(e.target.value)}
                  className="h-8 rounded-md border border-line bg-transparent px-2 text-xs font-medium text-[var(--text-strong)] max-w-[160px]"
                >
                  {activeEngine.kind === 'native' && <option value="">Default local</option>}
                  {activeVoices.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                      {activeEngine.kind === 'native' && v.lang ? ` (${v.lang})` : ''}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {activeEngine?.kind === 'native' && (
              <button
                type="button"
                onClick={() => {
                  controllerRef.current?.refreshProbes()
                  setVoiceListTick((t) => t + 1)
                }}
                aria-label="Refresh system voices"
                className="p-1.5 rounded-md hover:bg-hover text-[var(--muted)] hover:text-[var(--text-strong)]"
              >
                <RefreshCw className="w-3 h-3" aria-hidden="true" />
              </button>
            )}

            {updatingMath && <span role="status">{queue.length ? 'Updating equations…' : 'Preparing narration…'}</span>}
            <EquationModeSelect disabled={Boolean(ctrlState.pendingSource)} />
            <label className="inline-flex items-center gap-1.5 text-[var(--muted)]">
              <span>Speed</span>
              <select
                aria-label="Playback speed"
                value={rate}
                onChange={(e) => handleRateChange(Number(e.target.value))}
                className="h-8 rounded-md border border-line bg-transparent px-2 text-xs font-medium text-[var(--text-strong)]"
              >
                {RATES.map((r) => (
                  <option key={r} value={r}>
                    {r}×
                  </option>
                ))}
              </select>
            </label>

            <label className="inline-flex items-center gap-1.5 text-[var(--muted)]">
              <span>Read</span>
              <select
                aria-label="Reading scope"
                value={ctrlState.mode}
                onChange={(e) => controllerRef.current?.setMode(e.target.value)}
                className="h-8 rounded-md border border-line bg-transparent px-2 text-xs font-medium text-[var(--text-strong)]"
              >
                <option value="lesson">This lesson</option>
                <option value="chapter">Entire chapter</option>
              </select>
            </label>

            <label className="inline-flex items-center gap-1.5 text-[var(--text)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={ctrlState.followSpeech}
                onChange={(e) => handleFollowChange(e.target.checked)}
                className="w-4 h-4 accent-[var(--accent)]"
              />
              <span>Follow narration</span>
            </label>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-[var(--muted)]" aria-live="polite">
            {ctrlState.message && <span className="text-[var(--warning)]">{ctrlState.message}</span>}
            {!ctrlState.message && (
              <span>
                {ctrlState.pendingSource
                  ? `Switching to ${ctrlState.pendingSource}…`
                  : activeEngine
                    ? activeEngine.isLocal
                      ? 'On this device'
                      : ctrlState.geminiModel
                    : 'Choose a listening source'}
              </span>
            )}
            {ctrlState.endedChapterReady && onNextLesson && (
              <button
                type="button"
                onClick={onNextLesson}
                className="text-[var(--accent)] font-medium underline underline-offset-2"
              >
                Play next lesson
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
