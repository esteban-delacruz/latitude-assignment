# The Ember Altar — Character Interaction Scene

A take-home prototype: a **presentation layer for a narrative-RPG framework** —
the UI surface where characters appear, speak, and behave in a scene, and where a
creator can reshape that presentation without touching the content. The same
scene (*The Ember Altar*, from the brief) renders through three very different
presentations, all driven by JSON.

<img width="1251" height="758" alt="Capture" src="https://github.com/user-attachments/assets/4497ebc2-7ff7-4806-b597-bb0b715c58ed" />

Loom Demo: https://www.loom.com/share/30da222fd3804fc5b1037a7dae847147

## Run it

```bash
cd app
npm install
npm run dev          # http://localhost:5173
```

Node 18+. The app reads design tokens from `design-system/`, so run it from
inside this repo. Full instructions, controls, and a feature/requirement
walkthrough are in **[`app/README.md`](app/README.md)**.

## What's where

| Path                | What it is |
| ------------------- | ---------- |
| [`app/`](app)                       | The runnable React + TypeScript prototype (start here). |
| [`design-system/`](design-system)   | The **Vignette** design system — palette, type, spacing, primitives the app builds on. |
| [`docs/`](docs)                     | Write-ups + the original brief (`assignment.txt`). |
| [`presentation-layer/`](presentation-layer) | Source design exports + generated art assets (spritesheets, background). |

## Read about it

- **[`app/README.md`](app/README.md)** — run instructions, controls, the three
  presentations, the JSON model, and how each brief requirement is addressed.
- **[`docs/DESIGN_RATIONALE.md`](docs/DESIGN_RATIONALE.md)** — default design
  decisions, the creator-model seams, accessibility, trade-offs.
- **[`docs/AI_WORKFLOW.md`](docs/AI_WORKFLOW.md)** — where AI helped, where I
  overrode it, and what I'd build next.
