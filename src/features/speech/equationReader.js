import { speakMath } from './mathSpeech.js'

function presentation(math, mode) {
  const root = math.querySelector('semantics')?.firstElementChild
  if (!root) return null
  const text = root.textContent.replace(/\s/g, '')
  // Retain domain-specific readings where presentation MathML is ambiguous.
  if (/[⃗⇌⟶]|[A-Z].*→.*[A-Z]/.test(text) ||
      (/^(?:[A-Z][a-z]?\d*){2,}$/.test(text) && /\d/.test(text)) ||
      Array.from(root.querySelectorAll('mtext')).some(n => /^\s+[A-Za-z]/.test(n.textContent)) ||
      (mode === 'natural' && /^(?:d.\s*d.|∂.∂.)$|∫.*d[a-zA-Z]$/u.test(text))) return null
  // Send presentation MathML only. Exclude TeX annotations and visual HTML.
  const xml = new XMLSerializer().serializeToString(root)
  return '<math xmlns="http://www.w3.org/1998/Math/MathML">' + xml + '</math>'
}

export function createEquationReader() {
  let worker
  let serial = 0
  const requests = new Map()

  function dispose() {
    worker?.terminate()
    worker = null
    for (const resolve of requests.values()) resolve([])
    requests.clear()
  }

  function translate(expressions, mode) {
    if (!worker) {
      worker = new Worker(new URL('./equations.worker.js', import.meta.url), { type: 'module' })
      worker.onmessage = ({ data }) => requests.get(data.id)?.(data.results)
      worker.onerror = dispose
      worker.onmessageerror = dispose
    }
    return new Promise(resolve => {
      const id = ++serial
      const timer = setTimeout(dispose, 15000)
      requests.set(id, results => {
        clearTimeout(timer)
        requests.delete(id)
        resolve(results)
      })
      worker.postMessage({ id, expressions, mode })
    })
  }

  async function prepare(article, mode) {
    if (!article || mode === 'skip') return speakMath
    try {
      const nodes = new Map()
      const unique = new Map()
      for (const math of article.querySelectorAll('.katex math')) {
        if (math.closest('[data-quiz-root], details:not([open]) > *:not(summary)')) continue
        const xml = presentation(math, mode)
        if (!xml) continue
        if (!unique.has(xml)) unique.set(xml, unique.size)
        nodes.set(math, unique.get(xml))
      }
      if (!unique.size) return speakMath
      const results = await translate([...unique.keys()], mode)
      return math => results[nodes.get(math)] || speakMath(math, mode)
    } catch {
      dispose()
      return speakMath
    }
  }
  return { prepare, dispose }
}
