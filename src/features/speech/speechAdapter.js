/**
 * Injectable adapter over browser window.speechSynthesis.
 * Strictly filters to localService === true voices (no cloud APIs or keys).
 */
export function createBrowserSpeechAdapter() {
  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function'

  function getSynth() {
    return supported ? window.speechSynthesis : null
  }

  return {
    isSupported: supported,
    getLocalVoices() {
      const synth = getSynth()
      if (!synth) return []
      try {
        return synth
          .getVoices()
          .filter((v) => v && v.localService === true)
      } catch {
        return []
      }
    },
    onVoicesChanged(callback) {
      const synth = getSynth()
      if (!synth) return () => {}
      const handler = () => callback()
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', handler)
        return () => synth.removeEventListener('voiceschanged', handler)
      }
      const prev = synth.onvoiceschanged
      synth.onvoiceschanged = handler
      return () => {
        if (synth.onvoiceschanged === handler) synth.onvoiceschanged = prev
      }
    },
    speak({ text, voiceURI = '', rate = 1, onBoundary, onEnd, onError }) {
      const synth = getSynth()
      if (!synth) {
        onError?.(new Error('Speech synthesis not supported'))
        return
      }
      try {
        const utterance = new window.SpeechSynthesisUtterance(text)
        utterance.rate = Math.min(2, Math.max(0.75, Number(rate) || 1))
        if (voiceURI) {
          const match = synth
            .getVoices()
            .find((v) => v.localService === true && v.voiceURI === voiceURI)
          if (match) utterance.voice = match
        }
        utterance.onboundary = event => {
          if (event.name === 'word' || !event.name) onBoundary?.(event.charIndex)
        }
        utterance.onend = () => onEnd?.()
        utterance.onerror = (event) => onError?.(event)
        synth.speak(utterance)
      } catch (err) {
        onError?.(err)
      }
    },
    cancel() {
      const synth = getSynth()
      if (!synth) return
      try {
        synth.cancel()
      } catch {
        // ignore cancel errors
      }
    },
    pause() {
      const synth = getSynth()
      if (!synth) return
      try {
        if (typeof synth.pause === 'function') synth.pause()
      } catch {
        // ignore
      }
    },
    resume() {
      const synth = getSynth()
      if (!synth) return
      try {
        if (typeof synth.resume === 'function') synth.resume()
      } catch {
        // ignore
      }
    },
  }
}
