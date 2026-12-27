import './_alias.js'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'

const { buildCatalogIndex } = await import('@/features/content/catalog.js')
const { buildSearchIndex, searchCatalog, splitHighlightSegments } = await import('@/features/search/searchIndex.js')

const manifestPath = path.resolve(process.cwd(), 'public', 'openlearn', 'manifest.json')
const rawManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
const catalog = buildCatalogIndex(rawManifest)
const searchIndex = buildSearchIndex(catalog.lessons)

test('bundled manifest finds exact title, handles typo kinematcs, and whole-token aliases', () => {
  const exact = searchCatalog(searchIndex, 'circular motion kinematics')
  assert.ok(exact.hits.length > 0)
  assert.equal(
    exact.hits[0].lesson.id,
    'jee-physics-circular-motion-circular-motion-kinematics-and-angular-variables'
  )

  // One-edit typo suggestion on >=5 char words
  const typo = searchCatalog(searchIndex, 'kinematcs')
  assert.equal(typo.suggestion, 'kinematics')
  assert.ok(typo.hits.length > 0)

  // Alias SHM -> simple harmonic motion
  const shm = searchCatalog(searchIndex, 'SHM')
  assert.ok(shm.hits.some((h) => h.lesson.chapter.toLowerCase().includes('simple harmonic motion')))

  // Whole token alias rule: 'com' matches Center of Mass, 'combination' does NOT expand 'com'
  const comb = searchCatalog(searchIndex, 'combination')
  assert.ok(comb.hits.length > 0)
  assert.ok(comb.hits.every((h) => !h.lesson.title.toLowerCase().includes('center of mass')))

  // Highlight segments never inject HTML
  const segs = splitHighlightSegments('Circular Motion Kinematics', ['motion'])
  assert.deepEqual(segs, [
    { text: 'Circular ', match: false },
    { text: 'Motion', match: true },
    { text: ' Kinematics', match: false },
  ])
})

test('search latency over 893 bundled lessons stays well under 100ms p95', () => {
  const queries = [
    'circular motion', 'shm', 'thermodynamics', 'bayes theorem', 'alcohols',
    'kinematics', 'electrostatics', 'matrices', 'vectors', 'optics',
    'equilibrium', 'gauss law', 'integration', 'differentiation', 'atomic',
    'com', 'emi', 'benzene', 'carbonyl', 'limits',
    'probability', 'straight lines', 'parabola', 'ellipse', 'hyperbola',
    'work energy', 'rotational', 'gravitation', 'waves', 'sound',
  ]
  // Warm up
  searchCatalog(searchIndex, 'circular motion')

  const times = []
  for (const q of queries) {
    const t0 = performance.now()
    searchCatalog(searchIndex, q, { limit: 8 })
    times.push(performance.now() - t0)
  }
  times.sort((a, b) => a - b)
  const p95 = times[Math.floor(times.length * 0.95)]
  assert.ok(p95 < 100, `Expected search p95 < 100ms, got ${p95.toFixed(2)}ms`)
})
