import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const { parseFlashcardDeck, parseTags, splitSolution, cleanAssetPath } = await import(
  '@/features/flashcards/parser.js'
)
const {
  createEmptyFlashcardsState,
  reduceFlashcardsAction,
  sanitizeFlashcardsState,
  computeNextIntervalDays,
  getDeckProgress,
} = await import('@/features/flashcards/store.js')

test('parseTags handles bracketed, plain, quoted, and capped tags', () => {
  assert.deepEqual(parseTags('[kinematics, vector, relative]'), ['kinematics', 'vector', 'relative'])
  assert.deepEqual(parseTags('formula, units, si'), ['formula', 'units', 'si'])
  assert.deepEqual(parseTags(''), [])
  assert.equal(parseTags('a, b, c, d, e, f, g, h').length, 6)
})

test('cleanAssetPath strips markdown image syntax, backticks, and ignores none', () => {
  assert.equal(cleanAssetPath('assets/foo.png'), 'assets/foo.png')
  assert.equal(cleanAssetPath('`assets/bar.png`'), 'assets/bar.png')
  assert.equal(cleanAssetPath('![diag](assets/baz.png)'), 'assets/baz.png')
  assert.equal(cleanAssetPath('none'), '')
  assert.equal(cleanAssetPath(''), '')
})

test('splitSolution isolates headline Answer, step body, and Trap note cleanly', () => {
  const sample = `**Answer:** $W = P\\Delta V$ for constant pressure.

- Expand against constant external pressure $P$.
- Integrate $dW = P\\,dV$ from $V_1$ to $V_2$.
- Trap: Don't confuse compression sign in physics vs chemistry.`

  const res = splitSolution(sample)
  assert.equal(res.answer, '$W = P\\Delta V$ for constant pressure.')
  assert.match(res.body, /Expand against constant external pressure/)
  assert.equal(res.trapNote, "Don't confuse compression sign in physics vs chemistry.")
  assert.doesNotMatch(res.body, /Trap:/)
})

test('flashcards index covers all 893 manifest lessons and every real deck parses cleanly', () => {
  const manifest = JSON.parse(fs.readFileSync(path.resolve('public/openlearn/manifest.json'), 'utf8'))
  const index = JSON.parse(fs.readFileSync(path.resolve('public/flashcards/index.json'), 'utf8'))

  assert.equal(index.totalLessons, manifest.length)
  assert.equal(index.totalDecks, 1180)
  assert.equal(index.totalCards, 23600)

  let parsedDecks = 0
  let parsedCards = 0
  for (const lesson of manifest) {
    const decks = index.lessons[lesson.id]
    assert.ok(Array.isArray(decks) && decks.length >= 1, `Missing decks for ${lesson.id}`)
    for (const d of decks) {
      const filePath = path.resolve('public/flashcards', d.p)
      assert.ok(fs.existsSync(filePath), `Missing deck file ${d.p}`)
      const raw = fs.readFileSync(filePath, 'utf8')
      const deck = parseFlashcardDeck(raw, { deckId: d.id, title: d.t, deckNumber: d.n })
      assert.equal(deck.cards.length, 20, `Expected 20 cards in ${d.p}`)
      for (const card of deck.cards) {
        assert.ok(card.front.length > 0, `Empty front in ${d.p}#${card.number}`)
        assert.ok(card.hint.length > 0, `Empty hint in ${d.p}#${card.number}`)
        assert.ok(card.rawSolution.length > 0, `Empty solution in ${d.p}#${card.number}`)
        assert.ok(card.id.startsWith(deck.deckId), `Bad card id in ${d.p}#${card.number}`)
      }
      parsedDecks += 1
      parsedCards += deck.cards.length
    }
  }
  assert.equal(parsedDecks, 1180)
  assert.equal(parsedCards, 23600)
})

test('flashcards reducer schedules SRS intervals, stars, undo, reset, and rejects corruption', () => {
  const now = new Date('2026-12-27T10:00:00Z')
  let state = createEmptyFlashcardsState()

  state = reduceFlashcardsAction(
    state,
    { type: 'RATE_CARD', cardId: 'd1::1', rating: 'again', lessonId: 'l1', deckId: 'd1', deckNumber: 1 },
    { now }
  )
  assert.equal(state.cards['d1::1'].stage, 0)
  assert.equal(state.cards['d1::1'].lapses, 1)
  assert.equal(state.totalReviewed, 1)

  const beforeGood = state.cards['d1::1']
  state = reduceFlashcardsAction(
    state,
    { type: 'RATE_CARD', cardId: 'd1::1', rating: 'good', hinted: true, lessonId: 'l1', deckId: 'd1' },
    { now }
  )
  assert.equal(state.cards['d1::1'].stage, 1)
  assert.equal(state.cards['d1::1'].hinted, true)
  assert.equal(computeNextIntervalDays(state.cards['d1::1'], 'good'), 3)

  state = reduceFlashcardsAction(state, { type: 'RESTORE_CARD', cardId: 'd1::1', prevRecord: beforeGood }, { now })
  assert.equal(state.cards['d1::1'].rating, 'again')
  assert.equal(state.totalReviewed, 1)

  state = reduceFlashcardsAction(state, { type: 'TOGGLE_STAR', cardId: 'd1::2' }, { now })
  assert.equal(state.starred['d1::2'], true)

  const prog = getDeckProgress(state, 'd1', 20, now)
  assert.equal(prog.seen, 1)
  assert.equal(prog.again, 1)
  assert.equal(prog.starred, 1)

  state = reduceFlashcardsAction(state, { type: 'RESET_DECK', deckId: 'd1' }, { now })
  assert.equal(Object.keys(state.cards).length, 0)
  assert.equal(state.starred['d1::2'], true) // stars preserved

  const clean = sanitizeFlashcardsState(
    JSON.parse('{"cards":{"__proto__":{"rating":"easy"},"ok::1":{"rating":"bogus","stage":99}},"totalReviewed":-5}')
  )
  assert.equal(Object.prototype.hasOwnProperty.call(clean.cards, '__proto__'), false)
  assert.equal(clean.cards['ok::1'].rating, 'good')
  assert.equal(clean.cards['ok::1'].stage, 5)
  assert.equal(clean.totalReviewed, 0)
})
