# Vignette — Character Interaction Scene

A presentation layer for a narrative-RPG framework: the UI surface where two or
more characters appear together and a dramatic moment plays out between them. A
scene is built from three materials — **dialogue**, **narrative description**,
and **performance cues** (mannerisms, gestures, lighting) — and the *same*
content can be rendered through completely different presentations.

The demo scene is **The Ember Altar** (from the brief, Appendix A): the party —
Riven and Pell — confronts the fire-cultist Adept Sereth and his two silent
thugs at an altar to the Dragon Queen, and the scene ends as the fight ignites.

---

## Run

**Prerequisites:** Node 18+ (developed on Node 22). The app imports the Vignette
design-system tokens from `../design-system`, so run it from **inside this repo**
(the folder layout matters — don't copy `app/` out on its own).

```bash
cd app
npm install
npm run dev          # http://localhost:5173
```

| Script            | What it does                                         |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Vite dev server with HMR at `localhost:5173`         |
| `npm run build`   | Type-check (`tsc --noEmit`) **and** production build |
| `npm run preview` | Serve the built bundle locally                       |

There is no environment setup, API key, or backend — it's a self-contained
front-end prototype.

---

## Playing the scene

- **Advance a beat:** press **Enter** (or **Space** / **→** / **L**), or **click
  anywhere** on the stage. If text is still revealing, the first input completes
  the line; the next advances.
- **Step back:** **J** (or **←**).
- **Auto-play / pause:** **K**, or the play/pause control.
- **Choose at the branch:** click an option, or press its **number key**
  (**1**, **2**, **3**). The first option is focused automatically.
- **Switch presentation live:** the **Director** control (top-center) re-renders
  the *same* content at the *same* position in another mode. This is the whole
  point of the content/presentation seam — and it's a creator-preview tool, not
  part of the scene itself.
- **Transport** (bottom-center) and the **auto-play / restart** chrome each carry
  tooltips with their keyboard shortcuts.

---

## The three presentations

All three render the identical `scene.ember-altar.json` content. Switch between
them live with the Director.

### Classic Stage — the default
The intentional, out-of-the-box experience. Both camps flank an atmospheric
stage over the altar art; the party reads from the left, the cultists from the
right, and the dialogue panel leans toward whoever is speaking. The active
speaker brightens and lifts forward while everyone else desaturates and recedes.
Dialogue reveals with a deliberate typewriter, narration is set apart, cues show
as chips, and a Tension meter tracks the rising stakes. Cross-fades between
beats.

### Narrative — interactive-fiction mode
Portraits recede to small inline circular marks and **prose carries the moment**.
Beats *stream* into an accumulating manuscript (instead of replacing one another)
on a parchment ground, cues become inline stage-directions, and there's no meter.
Tests the model's flow assumption (beat-at-a-time vs. accumulating stream) and
the portrait's role (hero vs. footnote).

### Tense Spotlight — stripped-back, high-contrast
A single lit column: the speaker's portrait above the name and a display-size
line, the location pushed back behind a dark wash with a warm overhead pool,
accents pulled to **mono**, hard cuts, no meter. The two silent thugs appear only
during the narration that sets the room, then fall away when a single speaker is
lit. Tests stripping presentation back to one focal point over the same beats.

---

## The JSON model

The whole thing is **JSON-driven**. A creator authors two kinds of document and
never edits the renderer:

```
CONTENT  (what happens)            PRESENTATION  (how it's shown)
scene.ember-altar.json       ×     present.classic-stage.json   (default)
                                   present.narrative.json
                                   present.spotlight.json
```

- **Content** — characters and an ordered graph of beats (`narration` /
  `dialogue` / `choice`), each carrying optional **cues**, **silent reactions**
  (`react`), **expression changes** (`cast`), and **meter effects** (`set` /
  `effects`). It says nothing about how things look.
- **Presentation** — the dial-set that reshapes the same content: `layout`,
  whether sprites show, how dialogue/narration reveal, how cues display, accent
  usage, transitions, advance behavior.
- **Theme** — palette, type scale, and spacing live one level lower in the
  **Vignette design system** (`/design-system`), imported directly so tokens
  stay single-sourced.

Every presentation field is a **closed role that resolves to a token**
(`"font": "narrative"`, `"size": "lg"`, `"accent": "amber"`) — never raw CSS, a
hex value, or a font name. A creator gets real range but **cannot go off-brand or
below legibility**, and anything omitted inherits a safe default.

→ **Authoring guide for creators:** [`src/data/scene.schema.md`](src/data/scene.schema.md)
→ **The model, typed:** [`src/types.ts`](src/types.ts)

---

## How the brief's requirements are addressed

### 1. Default presentation flow
| Requirement | How it's met |
| --- | --- |
| Two+ characters present, with portraits + clear identity | Both camps stand on the stage as portrait figures with name plates; even the stripped Spotlight shows the speaker plus the silent thugs during narration. |
| Obvious who is speaking | The active speaker brightens to full saturation and lifts forward; others desaturate and recede. The name plate names them. |
| Deliberate pacing / reveal | Typewriter (configurable rate), rise, and fade reveals — pacing is a presentation setting, not hard-coded. |
| Narrative description as a distinct beat | Narration gets its own treatment per mode (a set-apart block, fullscreen, or inline manuscript). |
| Performance cues (mannerisms / gestures) | Three levels: cue chips on the line, portrait **expression swaps** animated by the verb in the expression name (a drawn blade "strikes" in), and **silent reactions** for present-but-mute characters. |
| Advance + at least one branching choice | Click / key / number-key advance; beat **b6** branches three ways into two paths. |
| Coherent visual + motion design | One token set (palette, type scale, spacing), shared easing/duration tokens, and consistent transitions across every mode. |

### 2. Creator configurability
Demonstrated with **two** variants beyond the default (Narrative, Tense
Spotlight), each pulling genuinely far from Classic Stage. The Director swaps
them live over unchanged content — none required touching the renderer, only
JSON.

### 3. The creator-facing JSON model
Content and presentation are separate documents ([`data/`](src/data)), the model
is documented for authors ([`scene.schema.md`](src/data/scene.schema.md)) and
typed ([`types.ts`](src/types.ts)), and the default scene plus all three
presentation configs ship as concrete, readable JSON.

---

## Accessibility

- **Screen readers:** each beat is announced via a polite `aria-live` region
  carrying the full line (the visual reveal is decorative).
- **Keyboard:** the whole scene plays from the keyboard (J / K / L, Enter /
  Space / arrows, number keys for choices); the first choice is focused on
  appearance, choices are a labeled group, and the Director is a real menu
  (Escape / click-outside / `aria-expanded`).
- **Reduced motion:** honors `prefers-reduced-motion` — typewriter becomes
  instant, the looping background video is suppressed for the still, animations
  collapse.
- Visible focus rings; icon buttons carry `aria-label` / `aria-pressed`.

## Responsive

Layouts are fluid (`clamp()`-based) with a phone breakpoint that rearranges
rather than shrinks: the stage collapses to one lead figure per side, the
manuscript portrait + gutter compact, the choice prompt focuses the deciding
character, and the chrome reflows clear of the centered Director.

---

## Project structure

The runnable app is in `app/`. The deliverable write-ups live in the repo-root
`docs/` (next to the brief), and the Vignette design system in `design-system/`.

```
app/
  src/
    main.tsx              mount: load the JSON model, render the player
    types.ts              the JSON model as TypeScript (the schema, typed)
    ScenePlayer.tsx       engine — graph walk, meters, choices, staging, Director
    SceneFrame.tsx        presentation-driven scaffold (bg, sprites, chrome, dock)
    runtime/
      tokens.ts           role -> design-token resolution (the guard rail)
      reveal.tsx          typewriter / fade / rise text reveal (+ reduced-motion)
      portraits.ts        resolves expression -> bundled portrait image URL
      SpriteFigure.tsx    portrait -> staged figure + action-based swap transition
    components/           design-system primitives (DialogueBox, ChoiceList,
                          Director, TransportBar, Tooltip, atoms)
    data/                 creator-authored content + presentation JSON + schema
    assets/               transparent character portraits + looping background video
  public/assets/          altar background still (video fallback)

docs/                     design rationale + AI-workflow write-up (repo root)
design-system/            Vignette tokens + primitives (imported by the app)
```

## Tech

React 18 + TypeScript, built with Vite. No runtime UI dependencies — components
are built directly on the Vignette design-system tokens. `strict` TypeScript with
`noUnusedLocals` / `noUnusedParameters`.

## Documents

- [`../docs/DESIGN_RATIONALE.md`](../docs/DESIGN_RATIONALE.md) — default design
  decisions, the creator-model seams, accessibility, and trade-offs.
- [`../docs/AI_WORKFLOW.md`](../docs/AI_WORKFLOW.md) — where AI helped, where I
  overrode it, the system/creator line, and what I'd build next.
