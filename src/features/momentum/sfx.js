// Zero-dependency Web Audio API synthesizer for subtle, crisp Study Momentum chimes.
// Safe no-op when AudioContext is unavailable or blocked.

let audioCtx = null

function getContext() {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext || window.webkitAudioContext
  if (!Ctor) return null
  if (!audioCtx) {
    try {
      audioCtx = new Ctor()
    } catch {
      return null
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function tone({
  freq = 440,
  endFreq = null,
  duration = 0.1,
  type = 'triangle',
  gain = 0.06,
  delay = 0,
}) {
  const ctx = getContext()
  if (!ctx) return
  try {
    const start = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const amp = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration)
    }
    amp.gain.setValueAtTime(0.0001, start)
    amp.gain.linearRampToValueAtTime(gain, start + 0.008)
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    osc.connect(amp)
    amp.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + duration + 0.02)
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playCheckpoint() {
  tone({ freq: 523.25, endFreq: 659.25, duration: 0.075, type: 'sine', gain: 0.06 })
  tone({ freq: 783.99, duration: 0.12, type: 'sine', gain: 0.055, delay: 0.05 })
}

export function playCoin() {
  tone({ freq: 987.77, duration: 0.075, type: 'sine', gain: 0.06 })
  tone({ freq: 1318.5, duration: 0.15, type: 'sine', gain: 0.055, delay: 0.06 })
}

export function playSuccess() {
  const notes = [523.25, 659.25, 783.99, 1046.5]
  notes.forEach((n, idx) => {
    tone({
      freq: n,
      duration: idx === 3 ? 0.26 : 0.1,
      type: idx === 3 ? 'sine' : 'triangle',
      gain: idx === 3 ? 0.06 : 0.05,
      delay: idx * 0.07,
    })
  })
}

export function playFlowUp(pace = 2) {
  const base = pace >= 3 ? 659.25 : 523.25
  tone({ freq: base, duration: 0.08, type: 'sine', gain: 0.05 })
  tone({ freq: base * 1.25, duration: 0.1, type: 'sine', gain: 0.055, delay: 0.055 })
  tone({ freq: base * 1.5, duration: 0.16, type: 'triangle', gain: 0.055, delay: 0.11 })
}

export function playChapterMastered() {
  const chord = [392.0, 523.25, 659.25, 783.99, 1046.5]
  chord.forEach((n, idx) => {
    tone({
      freq: n,
      duration: idx === chord.length - 1 ? 0.42 : 0.18,
      type: idx % 2 === 0 ? 'triangle' : 'sine',
      gain: 0.055,
      delay: idx * 0.06,
    })
  })
}

export function playSpinTick(progress = 0) {
  const freq = 460 + (1 - Math.min(1, Math.max(0, progress))) * 180
  tone({ freq, endFreq: freq * 0.82, duration: 0.028, type: 'triangle', gain: 0.03 })
}

export function playReward(rarity = 'common') {
  if (rarity === 'legendary') {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]
    notes.forEach((n, idx) => {
      tone({
        freq: n,
        duration: idx === 4 ? 0.34 : 0.12,
        type: 'sine',
        gain: 0.06,
        delay: idx * 0.07,
      })
    })
    return
  }
  if (rarity === 'rare') {
    tone({ freq: 587.33, duration: 0.11, type: 'triangle', gain: 0.055 })
    tone({ freq: 880, duration: 0.22, type: 'sine', gain: 0.055, delay: 0.085 })
    return
  }
  playCoin()
}

export function playStreak() {
  tone({ freq: 587.33, duration: 0.09, type: 'sine', gain: 0.055 })
  tone({ freq: 783.99, duration: 0.11, type: 'triangle', gain: 0.055, delay: 0.065 })
  tone({ freq: 1174.66, duration: 0.24, type: 'sine', gain: 0.055, delay: 0.13 })
}
