<p align="center">
  <img src="./public/favicon.svg" alt="OpenLearn logo" width="64" height="64" />
</p>

<h1 align="center">OpenLearn</h1>

<p align="center">
  Open-source JEE <em>(and soon NEET)</em> revision notes, diagrams, MCQ quizzes, and flashcards — all local-first, no login required.
</p>

<p align="center">
  <a href="https://learn.newtcbt.in"><img src="https://img.shields.io/badge/live-learn.newtcbt.in-C95234" alt="Live: learn.newtcbt.in" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/code-MIT-blue" alt="Code License: MIT" /></a>
  <a href="./CONTENT-LICENSE.md"><img src="https://img.shields.io/badge/content-CC%20BY--NC--SA%204.0-lightgrey" alt="Content License: CC BY-NC-SA 4.0" /></a>
</p>

<!-- Drop a screenshot at the root and uncomment:
![OpenLearn Preview](./preview.webp)
-->

## What's Inside

| Subject | Chapters | Lessons | MCQs |
| --- | ---: | ---: | ---: |
| Physics | 32 | 278 | 1,667 |
| Chemistry | 41 | 354 | 2,124 |
| Mathematics | 32 | 261 | 1,566 |
| **Total** | **105** | **893** | **5,357** |

Plus **23,600 flashcards** across **1,180 decks** covering every lesson.

## Features

- **Notes & Diagrams:** Markdown lessons with KaTeX math, Mermaid diagrams, zoomable WebP figures, White/Dark diagram toggle, and clean printing.
- **Flashcards:** Per-lesson and chapter decks with hints, stars, shuffle, filters, swipe gestures, SRS ratings, and keyboard shortcuts.
- **Quizzes & Mistake Review:** Locked first-attempt MCQs with solutions. Wrong answers return automatically on a +1, +3, +7 day schedule.
- **Read Aloud:** On-device neural voices (Kokoro-82M), system voices, or optional BYOK Gemini TTS with equation reading.
- **Ask Dave:** Study-doubt and help assistant. Works offline via local search, or plug in your own Gemini API key for chat and image/PDF doubts.
- **Local-First:** Zero accounts or cloud sync. Progress, notes, bookmarks, and settings stay in your browser with JSON backup export/import.

## Run Locally

```bash
git clone https://github.com/newtene/OpenLearn.git
cd OpenLearn
npm install
npm run dev
```

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

- **Code:** [MIT](./LICENSE)
- **Content:** [CC BY-NC-SA 4.0](./CONTENT-LICENSE.md)
