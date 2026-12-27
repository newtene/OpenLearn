// DOM references stay local to the reader. No wrappers inside Markdown or KaTeX.
export function wordTargets(chunk) {
  const spans = chunk.spans || []
  const targets = []
  let i = 0
  let weight = 0
  for (const match of chunk.text.matchAll(/[\p{L}\p{N}\p{M}]+(?:['’.-][\p{L}\p{N}\p{M}]+)*/gu)) {
    const start = match.index + chunk.blockOffset
    const end = start + match[0].length
    while (spans[i] && spans[i].at + spans[i].length <= start) i++
    const first = spans[i]
    if (!first || first.at > start) continue
    while (spans[i+1] && spans[i+1].at < end) i++
    const last = spans[i]
    const punctuation = chunk.text[match.index + match[0].length]
    weight += 2 + Math.min(10, match[0].length) + (/[,.!?;:]/.test(punctuation) ? 3 : 0)
    targets.push({
      index: match.index, weight,
      from: first.node, start: first.offset + start - first.at,
      to: last.node, end: last.offset + end - last.at,
    })
  }
  return targets
}

export function currentWord(words, clock) {
  if (!words.length || !clock) return null
  if (Number.isInteger(clock.wordOffset)) {
    return words.findLast(w => w.index <= clock.wordOffset) || words[0]
  }
  // Clip engines supply one duration for the entire chunk, not word timestamps.
  const fraction = clock.fraction ?? clock.elapsed / Math.max(1, words.length / 2.5)
  const cursor = words.at(-1).weight * fraction
  return words.find(w => w.weight > cursor) || words.at(-1)
}

function bounds(word) {
  if (!word.from.isConnected || !word.to.isConnected) return null
  if (word.from.nodeType !== 3) {
    return (word.from.querySelector('.katex-html') || word.from).getBoundingClientRect()
  }
  if (word.to.nodeType !== 3 || word.start > word.from.length || word.end > word.to.length) return null
  const range = document.createRange()
  range.setStart(word.from, word.start)
  range.setEnd(word.to, word.end)
  return range.getClientRects()[0]
}

export function followWithInk(chunk, controller, player) {
  const words = wordTargets(chunk)
  if (!words.length) return
  const ink = document.createElement('div')
  ink.className = 'narration-ink'
  ink.setAttribute('aria-hidden', 'true')
  document.body.append(ink)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame, last, lastScroll = -Infinity
  let dirty = true
  const invalidate = () => { dirty = true }
  const observer = new ResizeObserver(invalidate)
  observer.observe(chunk.element)
  if (player) observer.observe(player)
  window.addEventListener('scroll', invalidate, true)
  window.addEventListener('resize', invalidate)
  function tick(time) {
    frame = requestAnimationFrame(tick)
    const word = currentWord(words, controller.narrationClock())
    if (word === last && !dirty) return
    const changed = last !== word
    last = word
    dirty = false
    const rect = word && bounds(word)
    if (!rect?.width) {
      ink.hidden = true
      return
    }
    const bottom = player?.getBoundingClientRect().top ?? window.innerHeight
    const top = 80
    if (changed && time - lastScroll > 700 && (rect.bottom > bottom - 18 || rect.top < top)) {
      lastScroll = time
      window.scrollBy({ top: rect.top - (top + bottom) / 2, behavior: reduced.matches ? 'instant' : 'smooth' })
    }
    ink.hidden = rect.bottom < top || rect.bottom > bottom
    ink.style.width = rect.width + 4 + 'px'
    ink.style.transform = 'translate3d(' + (rect.left - 2) + 'px,' + (rect.bottom - 2) + 'px,0)'
  }
  frame = requestAnimationFrame(tick)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', invalidate, true)
    window.removeEventListener('resize', invalidate)
    observer.disconnect()
    ink.remove()
  }
}
