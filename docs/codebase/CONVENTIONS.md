# Coding Conventions

## Core Sections (Required)

### 1) Naming Rules

| Item | Rule | Example | Evidence |
|------|------|---------|----------|
| Files | lowercase descriptive names | `music.js`, `pwa.test.js` | `dist/`, `tests/` |
| Functions/methods | camelCase verbs/nouns | `scaleNotes`, `playSequence`, `migrateProgress` | `dist/*.js` |
| Types/interfaces | No TypeScript types; plain objects are used | `SCALES`, `CHORDS` | `dist/music.js` |
| Constants/env vars | uppercase for stable constants; `PORT` is read from process env | `KEY`, `ROOTS`, `PORT` | `dist/app.js`, `scripts/serve.mjs` |

### 2) Formatting and Linting

- Formatter: [TODO] no formatter configuration is committed.
- Linter: [TODO] no linter configuration is committed.
- Most relevant enforced rules: valid JavaScript syntax and passing tests.
- Run commands: `npm run check`, `npm test`.

### 3) Import and Module Conventions

- Import grouping/order: direct relative imports at the top of each ES module.
- Alias vs relative import policy: relative imports only; no path aliases.
- Public exports/barrel policy: modules export named functions/constants directly; no barrel file.

### 4) Error and Logging Conventions

- Error strategy by layer: pure music functions throw `RangeError`; UI catches audio/input errors and shows a toast; local persistence falls back to an in-memory session.
- Logging style and required context fields: no application logger; user-facing failures use the toast region.
- Sensitive-data redaction rules: no credentials or user audio are stored or transmitted; browser permissions remain opt-in.

### 5) Testing Conventions

- Test file naming/location rule: `tests/*.test.js`, executed by Node’s test runner.
- Mocking strategy norm: current tests use pure functions and filesystem contracts; no network or audio mocks are required.
- Coverage expectation: [TODO] no coverage threshold is configured.

### 6) Evidence

- `package.json`
- `dist/music.js`
- `dist/app.js`
- `tests/music.test.js`
