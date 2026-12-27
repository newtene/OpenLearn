import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const PUBLIC_ROOT = path.resolve(import.meta.dirname, '..', 'public')
const OPENLEARN_ROOT = path.join(PUBLIC_ROOT, 'openlearn')
const CONTENT_ROOT = path.join(OPENLEARN_ROOT, 'content')
const FLASHCARDS_CONTENT_ROOT = path.join(PUBLIC_ROOT, 'flashcards', 'content')

const IMAGE_EXT_RE = /\.(png|webp|jpg|jpeg|gif)$/i
const TEXT_EXT_RE = /\.(md|json)$/i

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

function relToOpenLearn(absPath) {
  return path.relative(OPENLEARN_ROOT, absPath).replace(/\\/g, '/')
}

function chapterOf(relPath) {
  const parts = relPath.split('/')
  return parts.length >= 4 ? parts.slice(0, 4).join('/') : ''
}

test('content directory has no duplicate image files (SHA-256)', () => {
  const byHash = new Map()
  const files = walk(CONTENT_ROOT).filter((p) => IMAGE_EXT_RE.test(p))

  for (const abs of files) {
    const buf = fs.readFileSync(abs)
    const hash = crypto.createHash('sha256').update(buf).digest('hex')
    const rel = relToOpenLearn(abs)
    if (!byHash.has(hash)) byHash.set(hash, [])
    byHash.get(hash).push(rel)
  }

  const duplicates = [...byHash.values()].filter((group) => group.length > 1)
  assert.equal(
    duplicates.length,
    0,
    `Found ${duplicates.length} duplicate image group(s). Reuse one file via content/.../assets/<name> instead of copying:\n${duplicates
      .slice(0, 10)
      .map((g) => `  - ${g.join(' == ')}`)
      .join('\n')}`
  )
})

test('public directory has no stray _manifest.json or .tmp files', () => {
  const bad = walk(PUBLIC_ROOT)
    .filter((p) => path.basename(p) === '_manifest.json' || /\.tmp$/i.test(p))
    .map((p) => path.relative(PUBLIC_ROOT, p).replace(/\\/g, '/'))

  assert.equal(
    bad.length,
    0,
    `Found stray files that should not be committed in public/:\n${bad
      .slice(0, 10)
      .map((f) => `  - ${f}`)
      .join('\n')}`
  )
})

test('all image asset references in lessons, quizzes, and flashcards resolve on disk', () => {
  const textFiles = [
    ...walk(CONTENT_ROOT).filter((p) => TEXT_EXT_RE.test(p)),
    ...walk(FLASHCARDS_CONTENT_ROOT).filter((p) => TEXT_EXT_RE.test(p)),
  ]
  const broken = []

  for (const abs of textFiles) {
    const text = fs.readFileSync(abs, 'utf8')
    if (!IMAGE_EXT_RE.test(text)) continue

    let fileChapter = ''
    if (abs.startsWith(CONTENT_ROOT)) {
      fileChapter = chapterOf(relToOpenLearn(abs))
    } else if (abs.startsWith(FLASHCARDS_CONTENT_ROOT)) {
      const fcRel = 'content/' + path.relative(FLASHCARDS_CONTENT_ROOT, abs).replace(/\\/g, '/')
      fileChapter = chapterOf(fcRel)
    }

    for (const m of text.matchAll(/content\/[A-Za-z0-9._/-]+\.(?:png|webp|jpg|jpeg|gif)/gi)) {
      if (!fs.existsSync(path.join(OPENLEARN_ROOT, m[0]))) {
        broken.push(`${path.relative(PUBLIC_ROOT, abs)} -> ${m[0]}`)
      }
    }

    for (const m of text.matchAll(/(?:\.\/)?assets\/([A-Za-z0-9._-]+\.(?:png|webp|jpg|jpeg|gif))/gi)) {
      const idx = m.index || 0
      const before = text.slice(Math.max(0, idx - 150), idx)
      if (/content\/[A-Za-z0-9._/-]+\/$/.test(before)) continue
      if (!fs.existsSync(path.join(OPENLEARN_ROOT, fileChapter, 'assets', m[1]))) {
        broken.push(`${path.relative(PUBLIC_ROOT, abs)} -> ${m[0]}`)
      }
    }
  }

  assert.equal(
    broken.length,
    0,
    `Found ${broken.length} broken image reference(s):\n${broken
      .slice(0, 15)
      .map((b) => `  - ${b}`)
      .join('\n')}`
  )
})
