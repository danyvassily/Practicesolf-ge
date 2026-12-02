# External Integrations

## Core Sections (Required)

### 1) Integration Inventory

| System | Type (API/DB/Queue/etc) | Purpose | Auth model | Criticality | Evidence |
|--------|-------------------------|---------|------------|-------------|----------|
| Web Audio API | Browser API | Local piano, scale and accompaniment synthesis | Browser permission/user gesture | high for sound; app remains navigable without it | `dist/audio.js` |
| Web MIDI API | Browser API | Optional digital-piano note input | Browser permission | low/optional | `dist/input.js` |
| MediaDevices microphone | Browser API | Optional monophonic pitch estimate | HTTPS + browser permission | low/optional | `dist/input.js` |
| Google Fonts | External stylesheet | Optional typography | No auth | low | `dist/styles.css` |
| IMSLP links | External web resources | External practice references | No auth | low | `dist/app.js`, `docs/SOURCES.md` |
| Static host | Deployment target | Serves `dist/` files | [TODO] account/project credentials outside repo | high for public availability | `.openai/hosting.json` |

### 2) Data Stores

| Store | Role | Access layer | Key risk | Evidence |
|-------|------|--------------|----------|----------|
| `localStorage` | Progression and counters | `dist/app.js` | Browser/device-local data can be cleared | `KEY`, `save`, `migrateProgress` |
| Cache Storage | Offline application assets | `dist/sw.js` | Stale cache until version changes | `VERSION`, service-worker lifecycle |

### 3) Secrets and Credentials Handling

- Credential sources: none in the repository; `.env` templates and secret reads were not detected.
- Hardcoding checks: no secrets found in the scan; public resource URLs are intentional.
- Rotation or lifecycle notes: [TODO] deployment account lifecycle is managed outside this repository.

### 4) Reliability and Failure Behavior

- Retry/backoff behavior: no retries; service worker uses cached response on network failure.
- Timeout policy: no external API timeout is required; audio/input are user-controlled.
- Circuit-breaker or fallback behavior: audio/input errors become toast messages; app continues without optional peripherals.

### 5) Observability for Integrations

- Logging around external calls: no remote integration logger; status is shown in the UI.
- Metrics/tracing coverage: none; local counters are product progression, not telemetry.
- Missing visibility gaps: [TODO] add manual device matrix for Safari/iPad and MIDI models.

### 6) Evidence

- `dist/audio.js`
- `dist/input.js`
- `dist/sw.js`
- `dist/app.js`
- `.openai/hosting.json`
