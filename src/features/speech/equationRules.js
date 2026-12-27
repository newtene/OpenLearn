// SRE's domain is process-wide. Only run one batch at a time in its worker.
export function createRuleReader(sre, maps) {
  const cache = new Map()
  const custom = async locale => {
    if (!Object.hasOwn(maps, locale)) throw new Error('Missing bundled math rules')
    return maps[locale]
  }
  let current
  return async (expressions, mode) => {
    const domain = mode === 'detailed' ? 'mathspeak' : 'clearspeak'
    if (current !== domain) {
      await sre.setupEngine({ locale: 'en', domain, style: 'default', custom })
      await sre.engineReady()
      current = domain
    }
    return expressions.map(xml => {
      const key = domain + xml
      if (cache.has(key)) return cache.get(key)
      try {
        const speech = sre.toSpeech(xml)
          .replace(/\b(Start|End)(Fraction|Root|Layout|Matrix|Binomial)\b/g, '$1 $2')
          .replace(/\s+/g, ' ').trim()
        if (!speech || /\bempty\b|⃗|\\[a-z]+/i.test(speech)) return ''
        if (cache.size >= 512) cache.delete(cache.keys().next().value)
        cache.set(key, speech)
        return speech
      } catch {
        return ''
      }
    })
  }
}
