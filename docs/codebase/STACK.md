# Technology Stack

## Core Sections (Required)

### 1) Runtime Summary

| Area | Value | Evidence |
|------|-------|----------|
| Primary language | JavaScript ES modules | `package.json`, `dist/*.js` |
| Runtime + version | Node.js 20+ for local server/tests; browser Web APIs in production | `README.md`, `package.json` |
| Package manager | npm, with no declared dependencies | `package.json` |
| Module/build system | Native browser modules served statically from `dist/`; no bundler | `package.json`, `dist/index.html`, `scripts/serve.mjs` |

### 2) Production Frameworks and Dependencies

| Dependency | Version | Role in system | Evidence |
|------------|---------|----------------|----------|
| None | N/A | The application intentionally keeps the runtime dependency-free for offline use | `package.json`, `docs/SOURCES.md` |

### 3) Development Toolchain

| Tool | Purpose | Evidence |
|------|---------|----------|
| Node `node:test` | Automated musical and PWA tests | `package.json`, `tests/*.test.js` |
| Node `--check` | Syntax validation | `package.json` |
| Custom Node HTTP server | Local static serving | `scripts/serve.mjs` |

### 4) Key Commands

```bash
npm start
npm test
npm run check
```

### 5) Environment and Config

- Config sources: `package.json`, `.openai/hosting.json`, `dist/manifest.webmanifest`.
- Required env vars: none; `PORT` is optional for the local server.
- Deployment/runtime constraints: static files in `dist/`; microphone needs HTTPS or localhost; MIDI depends on browser support.

### 6) Evidence

- `package.json`
- `scripts/serve.mjs`
- `dist/manifest.webmanifest`
- `.openai/hosting.json`
