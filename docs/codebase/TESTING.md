# Testing Patterns

## Core Sections (Required)

### 1) Test Stack and Commands

- Primary test framework: Node.js built-in `node:test`.
- Assertion/mocking tools: Node.js built-in `node:assert/strict`; no mocking library.
- Commands:

```bash
npm test
npm run check
```

- Integration/e2e tests: [TODO] no committed browser runner; manual browser recipe is recorded in `docs/VERIFICATION.md`.
- Coverage: [TODO] no coverage command is configured.

### 2) Test Layout

- Test file placement pattern: dedicated `tests/` directory.
- Naming convention: `*.test.js`.
- Setup files and where they run: none; each test imports modules directly.

### 3) Test Scope Matrix

| Scope | Covered? | Typical target | Notes |
|-------|----------|----------------|-------|
| Unit | yes | scales, chords, note spelling, SVG/XML contracts | `tests/music.test.js` |
| Integration | partial | PWA files and manifest contract | `tests/pwa.test.js` |
| E2E | manual only | routes, piano, impro, partition controls | `docs/VERIFICATION.md` |

### 4) Mocking and Isolation Strategy

- Main mocking approach: avoid external services; test pure exports and filesystem assets.
- Isolation guarantees: tests do not write user `localStorage`, access network, or require audio hardware.
- Common failure mode in tests: [TODO] browser-only APIs need a real browser or a focused adapter test.

### 5) Coverage and Quality Signals

- Coverage tool + threshold: [TODO]
- Current reported coverage: [TODO]
- Known gaps/flaky areas: Safari/iPad standalone mode, actual audio output, microphone pitch estimation, and MIDI hardware.

### 6) Evidence

- `package.json`
- `tests/music.test.js`
- `tests/pwa.test.js`
- `docs/VERIFICATION.md`
