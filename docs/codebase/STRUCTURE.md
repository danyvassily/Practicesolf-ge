# Codebase Structure

## Core Sections (Required)

### 1) Top-Level Map

| Path | Purpose | Evidence |
|------|---------|----------|
| `dist/` | Browser application, styles, assets, PWA files | `dist/index.html`, `dist/app.js` |
| `scripts/` | Local static server | `scripts/serve.mjs` |
| `tests/` | Node test files for music and PWA contracts | `tests/music.test.js`, `tests/pwa.test.js` |
| `docs/` | Product roadmap, sources, verification and codebase notes | `docs/ROADMAP.md`, `docs/SOURCES.md` |
| `.openai/` | Existing hosting metadata | `.openai/hosting.json` |

### 2) Entry Points

- Main runtime entry: `dist/index.html`, which loads `dist/app.js`.
- Secondary entry points: `scripts/serve.mjs` for local serving; `dist/sw.js` for PWA caching.
- How entry is selected: `npm start` runs the server, and the HTML module import boots the client.

### 3) Module Boundaries

| Boundary | What belongs here | What must not be here |
|----------|-------------------|------------------------|
| `dist/music.js` | Pure notes, scales, chords, staff SVG and MusicXML | DOM, storage, audio |
| `dist/audio.js` | Web Audio synthesis and cancellable playback | Progression or DOM decisions |
| `dist/input.js` | MIDI and microphone adapters | Persistent user data |
| `dist/app.js` | Route rendering, controls, progression and downloads | Server-side secrets or external backend calls |
| `dist/sw.js` | Cache lifecycle and fetch fallback | Application state mutation |

### 4) Naming and Organization Rules

- File naming pattern: lowercase names with extensions, such as `music.js` and `tests/pwa.test.js`.
- Directory organization pattern: static runtime files in `dist/`, tests in `tests/`, documentation in `docs/`.
- Import aliasing or path conventions: relative ES module imports only.

### 5) Evidence

- `dist/index.html`
- `dist/app.js`
- `dist/music.js`
- `package.json`
