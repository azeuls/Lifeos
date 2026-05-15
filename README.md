# Circle

Operator field manual. Concentric load-bearing domains.

Single-surface daily codex. Mobile-first PWA. Local-first storage. No notifications, no streaks-as-pressure, no telemetry.

See [`CODEX.md`](./CODEX.md) for doctrine, vocabulary, and full project brief.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build
```

## Hosted build

Auto-deployed to GitHub Pages on every push to `main` or
`claude/implement-codex-iEtkh`. URL: `https://azeuls.github.io/Lifeos/`.

**One-time setup (must be done in repo settings):**
Settings → Pages → **Source: GitHub Actions**. After that, push triggers
build + deploy via `.github/workflows/deploy.yml`. Watch progress in the
**Actions** tab. Install on iPhone: open the URL in Safari → Share → Add
to Home Screen.

## Stack

Vite + React + TypeScript + Tailwind. PWA via `vite-plugin-pwa` (service worker, manifest, installable to iOS / Android home screen). State persisted to `localStorage` under `circle:v1:*`.

## Layout

```
src/
  App.tsx              ← view router, state, persistence
  main.tsx
  components/          ← CircleVisualization, DomainMarker, RingLabel
  views/               ← HomeView, DomainView, CrisisView, ManualView, SettingsView
  lib/
    storage.ts         ← localStorage-backed async API
    domains.ts         ← rings + domain register
    state.ts           ← AppState / DomainEntry types, defaults
    time.ts            ← todayKey, countdown helpers
public/                ← manifest assets, icons, favicon
```
