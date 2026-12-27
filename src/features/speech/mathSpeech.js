// Read only the presentation MathML. KaTeX also includes a TeX annotation
// and an HTML drawing of the same expression, neither of which should speak.
const symbols = {
  '+': 'plus', '−': 'minus', '-': 'minus', '±': 'plus or minus', '∓': 'minus or plus',
  '=': 'equals', '≠': 'is not equal to', '≈': 'approximately equals', '≡': 'is equivalent to',
  '×': 'times', '⋅': 'dot', '·': 'dot', '÷': 'divided by', '/': 'over',
  '<': 'less than', '>': 'greater than', '≤': 'less than or equal to', '≥': 'greater than or equal to',
  '∩': 'intersection', '∪': 'union', '∅': 'empty set', '∉': 'does not belong to',
  '⊂': 'is a subset of', '⊆': 'is a subset of or equal to', '∀': 'for all', '∃': 'there exists',
  '∠': 'angle', '△': 'triangle', '⊥': 'perpendicular to', '∥': 'parallel to', 'ℓ': 'ell',
  '⟶': 'goes to', '⟹': 'implies', '⟺': 'if and only if', '∮': 'contour integral',
  '∝': 'is proportional to', '∞': 'infinity', '∂': 'partial', '∇': 'nabla',
  '∫': 'integral', '∑': 'sum', '∏': 'product', '→': 'approaches', '⇒': 'implies',
  '⇌': 'is in equilibrium with', '↔': 'in both directions', '∈': 'belongs to',
  '°': 'degrees', '′': 'prime', '!': 'factorial', '%': 'percent', '⁡': '',
  '(': 'open parenthesis', ')': 'close parenthesis', '[': 'open bracket', ']': 'close bracket',
  '{': 'open brace', '}': 'close brace', '…': 'and so on', '⋯': 'and so on',
  sin: 'sine', cos: 'cosine', tan: 'tangent', cot: 'cotangent', sec: 'secant',
  csc: 'cosecant', ln: 'natural log', lim: 'limit', 'ϕ': 'phi', 'ϵ': 'epsilon', 'ϑ': 'theta',
}
const greek = 'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho sigma tau upsilon phi chi psi omega'.split(' ')
Array.from('αβγδεζηθικλμνξοπρστυφχψω').forEach((letter, i) => {
  symbols[letter] = greek[i]
  symbols[letter.toUpperCase()] = 'capital ' + greek[i]
})
const units = {
  'm/s': 'metres per second', 'm/s2': 'metres per second squared',
  'km/h': 'kilometres per hour', 'kg/m3': 'kilograms per cubic metre',
  cm: 'centimetres', mm: 'millimetres', g: 'grams', A: 'amperes', mA: 'milliamperes',
  eV: 'electron volts', MeV: 'mega electron volts', K: 'kelvin', rad: 'radians',
  'N/m': 'newtons per metre', 'rad/s': 'radians per second', 'kg/m': 'kilograms per metre',
  C: 'coulombs', T: 'teslas', W: 'watts',
  'm': 'metres', 's': 'seconds', 'kg': 'kilograms', 'km': 'kilometres',
  'N': 'newtons', 'J': 'joules', 'Hz': 'hertz', 'V': 'volts', 'Pa': 'pascals',
}
const tag = el => el.localName
const raw = el => el.textContent.replace(/[\s⁡]/gu, '')
const join = parts => parts.filter(Boolean).join(' ')

export function speakMath(math, mode = 'natural') {
  if (!math || mode === 'skip') return ''
  const detailed = mode === 'detailed'
  const root = math.querySelector('semantics')?.firstElementChild ?? math
  const expression = raw(root)
  const reaction = /[A-Z]/.test(expression) && /[→⟶⇌]/.test(expression) && /[A-Z].*[A-Z]/.test(expression)
  const chemical = reaction || /^(?:[A-Z][a-z]?\d*){2,}$/.test(expression) && /\d/.test(expression)

  function sequence(nodes) {
    const words = []
    if (nodes.length === 2 && raw(nodes[0]) === '{' && tag(nodes[1]) === 'mtable') {
      return 'cases, ' + Array.from(nodes[1].children, read).join(', or ') + ', end cases'
    }
    const integral = nodes.some(n => raw(n).startsWith('∫'))
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      const next = nodes[i + 1]
      if (integral && raw(n) === 'd' && nodes.length - i === 2 && tag(next) === 'mi') {
        words.push('with respect to', read(next))
        break
      }
      // Only interpret a trailing unit in a quantity, not arbitrary variables.
      if (tag(n) === 'mn' && next?.localName === 'mtext' && !raw(next)) {
        const suffix = nodes.slice(i + 2).map(raw).join('')
        if (Object.hasOwn(units, suffix)) {
          words.push(read(n), units[suffix])
          break
        }
      }
      words.push(read(n))
    }
    return join(words)
  }

  function read(el) {
    if (!el) return ''
    const children = Array.from(el.children)
    const [base, sub, sup] = children
    const kind = tag(el)
    const text = el.textContent.trim()
    switch (kind) {
      case 'annotation': case 'annotation-xml': case 'mspace': case 'mphantom': return ''
      case 'semantics': return read(base)
      case 'mtext':
        return /^\s/u.test(el.textContent) && Object.hasOwn(units, text) ? units[text] : text
      case 'mi': case 'mo': case 'mn':
        if (el.getAttribute('mathvariant') === 'double-struck') {
          const sets = { N: 'natural numbers', R: 'real numbers', Z: 'integers', Q: 'rational numbers', C: 'complex numbers' }
          if (Object.hasOwn(sets, text)) return sets[text]
        }
        if (reaction && (text === '→' || text === '⟶')) return 'yields'
        return Object.hasOwn(symbols, text) ? symbols[text] : text
      case 'mfrac': {
        const a = read(base), b = read(sub)
        if (detailed) return 'start fraction, numerator ' + a + ', denominator ' + b + ', end fraction'
        if (a === '1' && b === '2') return 'one half'
        if (/^d [a-zA-Z]$/.test(a) && /^d [a-zA-Z]$/.test(b))
          return 'derivative of ' + a.slice(2) + ' with respect to ' + b.slice(2)
        if (a.startsWith('partial ') && b.startsWith('partial '))
          return 'partial derivative of ' + a.slice(8) + ' with respect to ' + b.slice(8)
        return tag(base) === 'mrow' || tag(sub) === 'mrow'
          ? 'the quantity ' + a + ', divided by the quantity ' + b + ', end fraction'
          : a + ' over ' + b
      }
      case 'msqrt': case 'mroot': {
        const radicand = kind === 'msqrt' ? sequence(children) : read(base)
        const prefix = kind === 'msqrt' ? 'square root of ' : read(sub) === '3' ? 'cube root of ' : 'root of order ' + read(sub) + ' of '
        return prefix + radicand + (detailed || el.nextElementSibling ? ', end root' : '')
      }
      case 'msup': case 'msub': case 'msubsup': case 'munder': case 'munderover': case 'mover': {
        const a = read(base), b = read(sub), c = read(sup)
        if (kind === 'mover' && ['→', '⟶'].includes(raw(base))) {
          return 'yields under ' + (raw(sub) === 'heat' ? 'heat' : b) + ','
        }
        if (kind === 'mover' && el.getAttribute('accent') === 'true') {
          const accents = { '⃗': 'vector', '→': 'vector', '˙': 'dot', '¨': 'double dot', '^': 'hat', 'ˆ': 'hat', '¯': 'bar', '‾': 'bar' }
          return (accents[raw(sub)] || b) + ' ' + a
        }
        if (['∫', '∑', '∏'].includes(raw(base)))
          return a + (kind === 'msup' ? ' up to ' : ' from ') + b + (c ? ' to ' + c : '') + ' of'
        if (a === 'limit') return 'limit as ' + b + ' of'
        if (kind === 'msup') {
          if (tag(base) === 'mtext' && /^\s/u.test(base.textContent) && Object.hasOwn(units, raw(el))) return units[raw(el)]
          if (raw(sub) === '∘' || raw(sub) === '°') return a + ' degrees'
          if (detailed) return a + ' superscript ' + b + ', end superscript'
          if (b === '2' || b === '3') return a + (b === '2' ? ' squared' : ' cubed')
          return a + ' to the power of ' + b + (tag(sub) === 'mrow' ? ', end power' : '')
        }
        if (kind === 'mover') return a + ' with ' + b + ' above'
        const lower = detailed ? ' subscript ' + b + ', end subscript' : (chemical ? ' ' : ' sub ') + b
        return a + lower + (c ? ' superscript ' + c + ', end superscript' : '')
      }
      case 'mtable':
        return 'matrix, ' + children.map((row, i) => 'row ' + (i + 1) + ', ' + read(row)).join(', ') + ', end matrix'
      case 'mtr': return children.map(read).join(', ')
      default: return sequence(children)
    }
  }
  return read(root).replace(/\s+/g, ' ').trim()
}
