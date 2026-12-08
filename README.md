# Italiano A1–B2

An interactive Italian course from absolute beginner to B2, built around the CILS/CELI exams.
One unit per week, three sessions per week, each made of short blocks.

- `index.html`, `css/`, `js/` — the app (plain HTML/CSS/JS, no build step)
- `content/a1.js` … `b2.js` — one module per level (format: `tools/SCHEMA.md`)
- `tools/validate.js` — content check: `node tools/validate.js --full content/*.js`
- `tools/make-pack.js`, `LANGUAGE-PACKS.md` — adding Russian, Hebrew or other explanation languages

Run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
Voice by Claude, the microphone check, the AI tutor and synced progress run when the page is
published as a Claude artifact; elsewhere the app falls back to the browser voice, self-rating
and progress saved in the browser.

## Licence

Free for non-commercial use. Code: PolyForm Noncommercial 1.0.0 (`LICENSE`). Course content in
`content/`: CC BY-NC-SA 4.0 (`LICENSE-CONTENT.md`). Commercial use needs written permission.
