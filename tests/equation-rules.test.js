import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import katex from 'katex'
import sre from 'speech-rule-engine'
import { createRuleReader } from '../src/features/speech/equationRules.js'
import { createEquationReader } from '../src/features/speech/equationReader.js'
import { speakMath } from '../src/features/speech/mathSpeech.js'

const maps = Object.fromEntries(['base', 'en'].map(name => [
  name, readFileSync(new URL('../node_modules/speech-rule-engine/lib/mathmaps/' + name + '.json', import.meta.url), 'utf8'),
]))
const read = createRuleReader(sre, maps)

test('SRE reads actual KaTeX MathML with distinct cached English styles', async () => {
  const xml = katex.renderToString('\\sqrt{x^2+y^2}', {output: 'mathml'})
    .match(/<math.*<\/math>/)[0].replace(/<annotation.*<\/annotation>/,'')
  const natural = await read([xml], 'natural')
  assert.match(natural[0], /square root of x squared plus y squared/i)
  const detailed = await read([xml], 'detailed')
  assert.match(detailed[0], /start root.*end root/i)
  assert.deepEqual(await read([xml], 'natural'), natural)
})

test('one expression failure does not drop other readings or poison the cache', async () => {
  let calls = 0
  const rules = createRuleReader({
    setupEngine() {}, engineReady() {},
    toSpeech(input) {
      calls++
      if (input === 'bad') throw Error('unsupported')
      return 'spoken'
    }
  }, maps)
  assert.deepEqual(await rules(['ok', 'bad', 'ok'], 'natural'), ['spoken', '', 'spoken'])
  assert.equal(calls, 2)
})

test('Skip and text-only articles need no worker', async () => {
  const reader = createEquationReader()
  assert.equal(await reader.prepare(null, 'skip'), speakMath)
  assert.equal(await reader.prepare({querySelectorAll: () => []}, 'natural'), speakMath)
  reader.dispose()
})

test('only unique expressions are sent and failed worker requests fall back', async t => {
  const root = { textContent: 'x', querySelectorAll: () => [] }
  const math = { closest: () => null, querySelector: () => ({firstElementChild: root}) }
  const article = { querySelectorAll: () => [math, {...math}] }
  const messages = []
  const originalWorker = globalThis.Worker
  const originalSerializer = globalThis.XMLSerializer
  t.after(() => {
    if (originalWorker) globalThis.Worker = originalWorker
    else delete globalThis.Worker
    if (originalSerializer) globalThis.XMLSerializer = originalSerializer
    else delete globalThis.XMLSerializer
  })
  globalThis.XMLSerializer = class { serializeToString() { return '<mi>x</mi>' } }
  globalThis.Worker = class {
    postMessage(msg) {
      messages.push(msg)
      if (messages.length === 1) this.onmessage({data: {id:msg.id, results:['spoken x']}})
      else this.onerror()
    }
    terminate() {}
  }
  const reader = createEquationReader()
  assert.equal(await reader.prepare(article, 'skip'), speakMath)
  assert.equal(messages.length, 0)
  const translate = await reader.prepare(article, 'natural')
  assert.equal(translate(math), 'spoken x')
  assert.equal(messages[0].expressions.length, 1)
  root.localName = 'mi'
  root.children = []
  root.getAttribute = () => null
  const fallback = await reader.prepare(article, 'detailed')
  assert.equal(fallback(math), 'x')
  reader.dispose()
})
