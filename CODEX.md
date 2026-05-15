# CODEX

**A field manual for development & construction. Also the project brief.**

---

## §00 — META

This document is two things at once and that is intentional.

It is the **handoff brief** for Claude Code to continue building the `Circle` application. It is also the operator's **personal codex** — a living reference for daily life, consulted like a manual. The technical project and the personal philosophy are inseparable here; one expresses the other.

Read top to bottom on first encounter. After that, re-read §01 (Operator) and §02 (Doctrine) at the start of every session. Skip to §07 (Next Build) for the next concrete task.

**Revision:** 0.2
**Operator:** Bea
**System name:** Circle
**Repository:** azeuls/lifeos

---

## §01 — OPERATOR

This is the human running the system. Claude Code: this section is non-negotiable context. Every decision you make should be informed by it.

- Autistic. ADHD. Executive function currently low.
- In recovery (ketamine). Frames this as *development & construction*, not *recovery from damage*. The distinction is load-bearing — never use illness language without prompt.
- Strongest mental hours: evening / night.
- Apps that haven't stuck in the past: Todoist, Notion. Failure mode: elaborate systems built then never opened.
- Location: UK. Use UK conventions (metric, en-GB, UK helplines).

**Implications for design:**

- Every interaction must reduce decisions, not add them.
- One screen = one model. No tab graveyards.
- Mobile-first. Phone is primary device. Desktop secondary.
- No notifications. No streaks-as-pressure. No guilt UI.
- Tone: SAS field manual. Terse. Operational. Never therapeutic, never cute.

---

## §02 — DOCTRINE

The model the application encodes. Also how the operator thinks about life.

**Concentric load-bearing domains.** Closer to centre = more load-bearing. Outer rings are designed to flex; their failure is the system absorbing stress, not the operator failing.

```
            [O-1] BUS                      ← outer ring, flex-tolerant
               │
        ┌──────┴──────┐
        │             │
   [M-1] JOB     [M-2] RGU                 ← middle ring, time-bound
        │             │
        └──────┬──────┘
       [I-1] HOUSE
       [I-2] BODY                          ← inner ring, daily basics
       [I-3] SLEEP
               │
           [C] CORE                        ← load-bearing centre
```

**Domain register:**

| Code | Name  | Ring   | Description                                    |
| ---- | ----- | ------ | ---------------------------------------------- |
| C    | CORE  | core   | Load-bearing. Clean state. Recovery practices. |
| I-1  | HOUSE | inner  | Environment. Physical space.                   |
| I-2  | BODY  | inner  | Eating, water, meds, movement.                 |
| I-3  | SLEEP | inner  | Recovery cycle.                                |
| M-1  | JOB   | middle | Employment search.                             |
| M-2  | RGU   | middle | Engineering summer course (RGU).               |
| O-1  | BUS   | outer  | Business development (AI / sales).             |

**Operational rules:**

1. CORE is tapped first, every day, always.
2. Three domains held = operational day. Five is a bonus, not the target.
3. Outer untouched is the system working, not failure.
4. Streaks are not the goal. Holding is the goal.
5. On bad days: hold CORE only. Sufficient.
6. Decide once in CFG. Do not re-decide at runtime.

---

## §03 — VOCABULARY

Always use these terms. Never substitute therapeutic alternatives.

| Use             | Do not use                    |
| --------------- | ----------------------------- |
| Operator        | User, patient, person         |
| Hold / held     | Complete, done, achieved      |
| Domain          | Category, area, bucket        |
| Field log       | Reflection, journal entry     |
| DURESS protocol | Crisis mode, emergency, panic |
| Construction    | Recovery, healing             |
| T+ days         | Days sober, clean streak      |
| CFG             | Settings, preferences         |
| § MANUAL        | Help, FAQ, about              |

All UI text is monospace by default. Body prose uses Inter (sans). No italic flourishes. No emotive language.

---

## §04 — DESIGN SYSTEM (LOCKED)

- Background: `#0d0c0a` (warm near-black)
- Accent: `#d4b896` (warm amber)
- Borders: `stone-800` family
- Type: JetBrains Mono (headings, codes, labels), Inter (body prose)
- All inputs 16px to prevent iOS zoom
- Section markers: `§01`, `§02`, etc.
- Status colours encode ring: outer (`#5c4f3a`) → middle (`#8a7250`) → inner (`#b8956b`) → core (`#d4b896`)

---

## §05 — REPO LAYOUT

```
circle/
├── README.md              ← short, operator-facing
├── CODEX.md               ← this file, kept up to date
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── components/        ← CircleVisualization, DomainMarker, RingLabel
│   ├── views/             ← HomeView, DomainView, CrisisView, ManualView, SettingsView
│   ├── lib/
│   │   ├── storage.ts     ← persistence abstraction (localStorage v1)
│   │   ├── domains.ts     ← RINGS constant, ALL_DOMAINS export
│   │   ├── state.ts       ← AppState, DomainEntry, defaultState
│   │   └── time.ts        ← todayKey, countdown helpers
│   └── styles.css
├── public/
│   ├── favicon.svg
│   ├── icon-192.png
│   └── icon-512.png
├── vite.config.ts
└── package.json
```

**Stack:** Vite + React + TypeScript + Tailwind + vite-plugin-pwa.
**Storage:** `localStorage` namespaced under `circle:v1:*`. Async API (`get` / `set` / `remove`) so future swap to IndexedDB or remote is structural, not surgical.

---

## §06 — ROADMAP

Ordered by load-bearing weight. Build inner → outer.

**Phase 1 — Foundation** ✓

- [x] Bootstrap Vite + React + TS + Tailwind PWA.
- [x] Port existing `circle.jsx` to new structure.
- [x] localStorage-backed persistence layer.
- [ ] PWA installable on iOS + Android home screen (verify on device).
- [ ] Lighthouse PWA score ≥ 90 (verify).

**Phase 2 — Memory** (confirm with operator before starting)

- [ ] Weekly view (`§02 — WEEK STATE`): seven days as a column-stacked ring readout.
- [ ] Field log: free-text entry per day, timestamped. Accessible from home as `§ LOG`.
- [ ] Data export to JSON (CFG page).
- [ ] Data import from JSON.

**Phase 3 — Reinforcement (the codex layer)**

- [ ] Full `§ MANUAL` rebuild as multi-page reference. Searchable. Each ring + domain has its own page.
- [ ] Per-domain "construction note" — paragraph in CFG, shown when domain page opens.
- [ ] DURESS protocol expansion.

**Phase 4 — System integrity**

- [ ] Encrypted backup to operator-controlled cloud (optional, off by default).
- [ ] Multi-device sync if requested.
- [ ] Native shells (Capacitor / Tauri) only if PWA proves insufficient.

**Not on the roadmap:** social, sharing, public profiles, AI chatbot, subscriptions, analytics, telemetry.

---

## §07 — NEXT BUILD

Phase 1 bootstrap is complete in this commit. Before Phase 2 work, confirm:

1. `npm run dev` serves at `localhost:5173`.
2. Visual parity with the original `circle.jsx` artifact.
3. State persists across full browser reload.
4. App installs to iOS home screen via Safari → Share → Add to Home Screen.
5. Lighthouse PWA audit ≥ 90.

Next concrete task: operator review on device, then decide Phase 2 entry point (weekly view vs field log).

---

## §08 — OPERATOR'S PERSONAL ENTRIES

This section is for the operator. Claude Code: do not modify. Read for context only.

> **On the model itself.**
> Recovery framing keeps the addiction at the centre of identity. Development & construction puts the operator at the centre, building the self. The clean-day counter is operational data, not an emotional milestone.

> **On bad days.**
> Hold CORE only. This is sufficient. The rest can wait. Do not interpret a quiet outer ring as failure — that is the system working as designed.

> **On the app.**
> The app is not the system. The app is a surface for the system. If the app fails, the system continues. If the operator forgets the app for a week, the rings still exist.

> **Open this app at one consistent trigger.**
> Not at a time. At a trigger. After dinner. When kettle goes on. Sitting down at desk. Same anchor every day.

---

## §09 — REVISION LOG

| Rev | Date       | Change                                                                                          |
| --- | ---------- | ----------------------------------------------------------------------------------------------- |
| 0.1 | 2026-05-14 | Initial codex. Handoff prepared.                                                                |
| 0.2 | 2026-05-15 | Phase 1 bootstrap: Vite + React + TS + Tailwind PWA. Artifact ported. localStorage persistence. |

---

*End of codex. Return to operations.*
