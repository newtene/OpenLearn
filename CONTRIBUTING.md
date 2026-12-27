# Contributing to OpenLearn

Thanks for helping improve OpenLearn. Both code fixes and study content fixes (typos, formulas, diagrams, flashcards, and new chapters) are welcome.

## Local Setup

```bash
git clone https://github.com/newtene/OpenLearn.git
cd OpenLearn
npm install
npm run dev
```

Content is served locally from `public/openlearn/` and `public/flashcards/`.

## Before Opening a Pull Request

Run both checks and make sure they pass:

```bash
npm run lint   # Checks src/ for syntax and lint issues (oxlint)
npm test       # Runs unit tests (tests/*.test.js), including flashcard deck and image checks
```

### What `npm test` Covers
- Chapter ordering, quiz validation, and heading IDs
- Parsing all flashcard decks across all lessons and SRS scheduling
- Search accuracy, aliases, and latency
- Local storage migrations, backup export/import, and review schedule logic
- Chapter mastery and Rewards math
- No duplicate images, broken image links, stray `_manifest.json`, or `.tmp` files in `public/`
- Read-aloud narration, equation reading, and voice switching

## Contributing Study Content

- **Notes & quizzes:** `public/openlearn/content/<exam>/<subject>/<chapter>/`
  - If you add a new lesson, also add its entry to `public/openlearn/manifest.json`.
- **Flashcards:** `public/flashcards/content/<exam>/<subject>/<chapter>/`
  - If you add a new deck, also add its entry to `public/flashcards/index.json`.
  - Run `npm test` after editing decks to verify every card parses cleanly.
- **Diagrams & images:**
  - Use **WebP** (`.webp`) for content diagrams instead of uncompressed PNGs.
  - Reuse an existing image via `content/.../assets/<name>.webp` instead of copying duplicates into another chapter.
  - Do not add copyrighted third-party textbook scans or watermarked images.

## Contributing Code

- Keep changes focused and minimal.
- Keep commit messages short, clear, and understandable.
- Do not commit API keys, secrets, `.env` files, or local absolute paths (like `/home/...`).
- Before starting a major feature or large structural change, open an issue first (or reach out to the maintainer).

## Licensing of Contributions

By submitting a pull request, you agree that your contribution is licensed under:
- **MIT License** ([LICENSE](./LICENSE)) for code, tests, and config files.
- **CC BY-NC-SA 4.0** ([CONTENT-LICENSE.md](./CONTENT-LICENSE.md)) for notes, quizzes, diagrams, and flashcards under `public/openlearn/` and `public/flashcards/`.
