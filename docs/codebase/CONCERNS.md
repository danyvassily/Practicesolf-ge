# Codebase Concerns

## Core Sections (Required)

### 1) Top Risks (Prioritized)

| Severity | Concern | Evidence | Impact | Suggested action |
|----------|---------|----------|--------|------------------|
| high | No real Safari/iPad hardware test | `docs/VERIFICATION.md` | Install, audio, permissions or viewport behavior may differ | Run a device matrix on iPadOS Safari before public promotion |
| med | Monophonic microphone estimate is heuristic | `dist/input.js` | False notes or missed notes can frustrate learners | Keep it explicitly indicative; add signal-quality feedback and device tests |
| med | Large route/controller file | `dist/app.js` | Changes can regress unrelated screens | Split routes into modules after the MVP stabilizes |
| low | External fonts and practice links can change | `dist/styles.css`, `docs/SOURCES.md` | Visual fallback or stale resources | Keep local system fallbacks and review URLs periodically |

### 2) Technical Debt

| Debt item | Why it exists | Where | Risk if ignored | Suggested fix |
|-----------|---------------|-------|----------------|---------------|
| No formatter/linter | V1 intentionally has no install step | `package.json` | Style regressions in growing `app.js` | [ASK USER] choose a lightweight formatter/linter policy |
| Custom SVG notation only | Keeps PWA dependency-free | `dist/music.js` | Rhythm, voices and two staves remain limited | Evaluate VexFlow when rhythm scope is approved |
| Inline HTML rendering | Small static app started as one client module | `dist/app.js` | Harder targeted testing | Extract route renderers and a small DOM helper |

### 3) Security Concerns

| Risk | OWASP category (if applicable) | Evidence | Current mitigation | Gap |
|------|--------------------------------|----------|--------------------|-----|
| External links and HTML strings | A03 / N/A | `dist/app.js` | Static known strings, `rel="noopener noreferrer"` on external links | [TODO] add CSP headers on the deployment host |
| Microphone/MIDI permission | N/A | `dist/input.js` | Explicit user buttons; no upload or persistence of samples | Device/browser permission UX remains to be tested |
| Local progress loss | N/A | `dist/app.js` | Export/import JSON retained | No cross-device backup or account sync by design |

### 4) Performance and Scaling Concerns

| Concern | Evidence | Current symptom | Scaling risk | Suggested improvement |
|---------|----------|----------------|-------------|-----------------------|
| Audio schedules many oscillators | `dist/audio.js` | Fine for short scales and 12 bars | Long arrangements could create many nodes | Use a shared synth/transport if arrangements grow |
| Full route re-render | `dist/app.js` | Simple and predictable | More expensive as screens grow | Componentize stable panels |

### 5) Fragile/High-Churn Areas

| Area | Why fragile | Churn signal | Safe change strategy |
|------|-------------|--------------|---------------------|
| `dist/app.js` | Contains navigation, UI and persistence | Scan reported it among the highest-churn files | Preserve existing route contracts and run browser smoke checks |
| `dist/music.js` | Small musical errors are user-visible | Existing tests cover core spelling | Add a focused test before changing formulas |

### 6) `[ASK USER]` Questions

1. [ASK USER] Should V2 receive real iPad/Safari hardware validation before the next feature batch?
2. [ASK USER] Should the next notation milestone adopt VexFlow and add rhythm/two-staff exercises, accepting a larger dependency footprint?

### 7) Evidence

- `docs/VERIFICATION.md`
- `dist/app.js`
- `dist/input.js`
- `dist/audio.js`
- `dist/sw.js`
- `docs/codebase/.codebase-scan.txt`
