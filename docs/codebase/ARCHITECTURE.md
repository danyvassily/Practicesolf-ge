# Architecture

## Core Sections (Required)

### 1) Architectural Style

- Primary style: static client application with small module boundaries.
- Why this classification: HTML imports browser modules, musical rules are pure, and progression is stored locally; there is no server API or database (`dist/index.html`, `dist/music.js`, `dist/app.js`).
- Primary constraints: offline-first static hosting, French accessible UI, and preservation/migration of local progression.

### 2) System Flow

```text
index.html -> app.js route -> music/audio/input modules -> localStorage or browser output
```

1. `dist/index.html` provides the shell, navigation, manifest and service-worker registration.
2. `dist/app.js` reads the hash route and renders the selected screen into `#main`.
3. Musical screens call pure functions from `dist/music.js` for notes, scales, chords, SVG and MusicXML.
4. Buttons call `dist/audio.js` for local synthesis or `dist/input.js` for optional MIDI/microphone input.
5. Quiz and V2 counters are validated, migrated and saved under versioned `localStorage` keys.
6. `dist/sw.js` caches same-origin application files and falls back to cache when the network is unavailable.

### 3) Layer/Module Responsibilities

| Layer or module | Owns | Must not own | Evidence |
|-----------------|------|--------------|----------|
| Presentation/router | HTML strings, route state, event binding | Musical formulas or server calls | `dist/app.js` |
| Musical model | Intervals, spelling, chord shapes, SVG/XML serialization | DOM or storage | `dist/music.js` |
| Audio adapter | Oscillator synthesis and scheduling cancellation | Progression or routing | `dist/audio.js` |
| Input adapter | Permission-gated MIDI/microphone events | Persistence or UI copy | `dist/input.js` |
| Persistence | Versioned local progress and export/import | Remote accounts | `dist/app.js` |

### 4) Reused Patterns

| Pattern | Where found | Why it exists |
|---------|-------------|---------------|
| Versioned migration | `migrateProgress` in `dist/app.js` | Preserve V1 user data while extending counters |
| Cancellable generation token | `generation` in `dist/audio.js` | Prevent stale scheduled notes after navigation/stop |
| Pure data definitions | `SCALES`, `CHORDS` in `dist/music.js` | Keep theory testable independently of UI |

### 5) Known Architectural Risks

- `dist/app.js` remains a large route/controller module, so feature changes can cause interaction regressions.
- The microphone estimator is intentionally heuristic and monophonic; it cannot certify a performed note.

### 6) Evidence

- `dist/index.html`
- `dist/app.js`
- `dist/music.js`
- `dist/audio.js`
- `dist/input.js`
