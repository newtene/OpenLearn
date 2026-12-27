import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import { parseFragment } from 'parse5'
import { extractSpeakableTextFromNode, extractArticleSpeechBlocks } from '../src/features/speech/extractBlocks.js'
const { sanitizePreferences } = await import('../src/features/store/schema.js')

// Adapt parsed KaTeX output to the small DOM surface used by the extractor.
function element(node, parentElement = null) {
  if (node.nodeName === '#text') return { nodeType: 3, nodeValue: node.value, textContent: node.value }
  const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]))
  const el = {
    nodeType: 1, localName: node.tagName, tagName: node.tagName, parentElement,
    classList: { contains: name => attrs.class?.split(' ').includes(name) },
    getAttribute: name => attrs[name],
    hasAttribute: name => Object.hasOwn(attrs, name),
    querySelector(name) {
      for (const child of this.children) {
        const hit = child.localName === name ? child : child.querySelector(name)
        if (hit) return hit
      }
      return null
    },
  }
  el.childNodes = node.childNodes.map(c => element(c, el))
  el.children = el.childNodes.filter(c => c.nodeType === 1)
  el.firstElementChild = el.children[0]
  el.textContent = el.childNodes.map(c => c.textContent).join('')
  return el
}
const render = (tex, displayMode = false) => katex.renderToString(tex, { displayMode })
const parse = html => element(parseFragment(html).childNodes[0])
const speak = (tex, mode) => extractSpeakableTextFromNode(parse(render(tex)), mode).trim()

for (const [tex, expected] of [
  ['9.8\\text{ m/s}^2', '9.8 metres per second squared'],
  ['1200\\text{ kg}', '1200 kilograms'],
  ['A\\xrightarrow{heat} B', 'A yields under heat, B'],
  ['\\mathbb R \\cap \\mathbb Z', 'real numbers intersection integers'],
  ['E=mc^2', 'E equals m c squared'],
  ['\\frac{1}{2}mv^2', 'one half m v squared'],
  ['\\sqrt{x^2+y^2}', 'square root of x squared plus y squared'],
  ['\\frac{dy}{dx}', 'derivative of y with respect to x'],
  ['\\int_0^1 x^2\\,dx', 'integral from 0 to 1 of x squared with respect to x'],
  ['\\theta=45^\\circ', 'theta equals 45 degrees'],
  ['\\mathrm{H_2O}', 'H 2 O'],
  ['2H_2+O_2\\rightarrow 2H_2O', '2 H 2 plus O 2 yields 2 H 2 O'],
  ['9.8\\,\\mathrm{m/s^2}', '9.8 metres per second squared'],
  ['\\vec{F}=ma', 'vector F equals m a'],
  ['\\lim_{x\\to0}x', 'limit as x approaches 0 of x'],
  ['\\begin{matrix}a&b\\\\c&d\\end{matrix}', 'matrix, row 1, a, b, row 2, c, d, end matrix'],
]) test(tex, () => assert.equal(speak(tex), expected))

test('detailed scope, skip and validation', () => {
  assert.equal(speak('\\frac{x^2}{y}', 'detailed'), 'start fraction, numerator x superscript 2, end superscript, denominator y, end fraction')
  assert.equal(speak('a+b','skip'), '')
  assert.equal(sanitizePreferences({ equationMode: 'skip' }).equationMode, 'skip')
  assert.equal(sanitizePreferences({ equationMode: 'unknown' }).equationMode, 'natural')
})

test('display math outside indexed paragraphs and nested displays are read once', () => {
  const p = parse('<p data-reading-block="0">Read ' + render('x^2',true) + ' now</p>')
  const nested = p.children[0]
  const display = parse(render('y^3', true))
  p.closest = display.closest = () => null
  nested.closest = selector => selector === '[data-reading-block]' ? p : null
  const article = { querySelectorAll: () => [p, nested, display] }
  assert.deepEqual(extractArticleSpeechBlocks(article).map(b => b.text), ['Read x squared. now','y cubed.'])
  assert.deepEqual(extractArticleSpeechBlocks(article,'skip').map(b => b.text), ['Read now'])
})

import { wordTargets, currentWord } from '../src/features/speech/narrationInk.js'
import { buildSpeechQueue } from '../src/features/speech/segmenter.js'

test('ink preserves offsets through repeated text, nested formatting, math and whitespace', () => {
  const p = parse('<p data-reading-block="3">One   <b>word</b>. One   <em>word</em>. Now ' + render('x^2') + ' again.</p>')
  p.closest = () => null
  const [a,b,c] = buildSpeechQueue(extractArticleSpeechBlocks({querySelectorAll: () => [p]}))
  assert.equal(currentWord(wordTargets(a), {wordOffset: 4}).from, p.children[0].firstElementChild ?? p.children[0].childNodes[0])
  assert.equal(currentWord(wordTargets(b), {fraction: 0.95}).from, p.children[1].childNodes[0])
  const words = wordTargets(c)
  assert.equal(words[1].from, words[2].from)
  assert.equal(words[1].from, p.children[2])
  assert.equal(currentWord(words, {fraction: 1}).start, 1)
  assert.equal(currentWord(words, {fraction: 1}).end, 6)
})
