# Vignette — Design System

**Vignette** is the *character interaction scene* presentation layer for a general
narrative-RPG framework: the UI surface where two or more characters appear together
and a dramatic moment plays out between them. A scene is built from three materials —
**dialogue** (the spoken line), **narrative description** (stage direction, environment),
and **performance cues** (mannerisms, gestures, lighting, sound). Vignette gives those
materials a consistent, theatrical visual language.

> **Aesthetic:** classic visual-novel, anime-leaning — bottom dialogue box with a
> speaker name plate and portrait, full-body character sprites, and a warm,
> **candlelit** palette tuned for *tense, dramatic, high-stakes* moments. The player
> drives a scene by **typing** a line or command and by tapping **action buttons**,
> with optional discrete **choices**.

This project IS the design system the compiler reads. Consumers link the single
`styles.css` and pull components from the generated bundle.

### Sources
No external codebase, Figma, or screenshots were provided — this system was authored
from the product brief. There are therefore no imported brand assets or fonts yet
(see **Caveats** at the bottom). Brand owner: **Pulse Studios** (`pulsestudiosgames.com`).

---

## Content fundamentals

How copy reads inside a Vignette scene.

- **Voice is literary and present-tense.** Narrative description is observational and
  unhurried: *"Rain finds the broken windowpane and begins, patiently, to come in."*
  It never addresses the player as "you the user" — only the character.
- **Dialogue is in curly quotes**, always: *"You came back. After everything — you came back."*
  Em-dashes and ellipses carry the dramatic timing; let lines trail and break.
- **Performance cues are short, lowercase, verb-first fragments** — `steps back`,
  `won't meet your eyes`, `voice tightens`, `lantern dims`. No period. They read as
  stage directions, not sentences.
- **UI chrome is sparse and quiet.** Labels are 1–2 words, Title Case for buttons
  (`Speak`, `Examine`, `Walk out`), ALL-CAPS with wide tracking for overlines/meters
  (`TENSION`, `ACT II · THE HARBOR, AFTER`). Commands are mono and slash-prefixed
  (`/enter Veyra left`, `/cue smirk`).
- **Second person addresses the *character*, first person is the character speaking.**
  The player "is" their character; the composer placeholder reads *"Say something as Kael…"*.
- **Tone:** intimate but high-stakes. Restraint over melodrama — the *cues* and the
  *Tension* track carry intensity so the prose doesn't have to shout.
- **Emoji:** never. This is a literary, in-world surface; iconography is line-drawn.

---

## Visual foundations

**Palette — warm & candlelit.** A warm near-black neutral ramp (`--ink-950 … --ink-300`,
brown-blacks, never blue-grey) under parchment text (`--paper-50/100/200`). Two accents:
**amber** (`--amber-400`, candlelight — focus, names, affirm) and **ember**
(`--ember-500`, hot orange — the single advance/commit action, risk). Six **speaker
accents** (`--speaker-amber/azure/violet/rose/sage/teal`) color-code characters across a
scene — the speaking character's name plate, portrait ring, and sprite glow all share
their accent. Status hues are kept warm so they stay in-world.

**Type.** Four families, all currently Google-Fonts substitutes:
- `--font-display` **Cormorant Garamond** — high-contrast serif for character names,
  act/scene titles. Dramatic, theatrical.
- `--font-narrative` **Newsreader** — the reading serif for spoken **dialogue** (roman)
  and **narrative description** (italic). Literary, warm.
- `--font-ui` **Mulish** — humanist sans for chrome: buttons, chips, overlines, meters.
- `--font-mono` **JetBrains Mono** — commands, system text, token values.
Dialogue never goes below ~17px; mobile hit targets ≥ 44px (`--tap-target`).

**Backgrounds & depth.** Scenes are radial, low-key, vignetted — a warm-to-dark
`radial-gradient` plus `--scrim-vignette` (darkened edges) for focus. UI floats *over*
art on **protection gradients**: `--scrim-bottom` (bottom fade) carries readable text,
and dialogue/composer panels are **translucent + blurred** (`--surface-dialogue`,
`--surface-overlay`, `backdrop-filter: blur`) rather than opaque — the art stays present
behind them.

**Cards & panels.** Soft, theatrical, not bubbly: radii `--radius-md (10)` for panels,
`--radius-lg (16)` for the dialogue box, `--radius-pill` for chips and meters. Borders
are hair-thin and low-contrast (`--border-subtle`), warmed to the accent on the panel's
**top edge** when a character is speaking. The name plate carries a 2px accent edge.

**Elevation.** Warm-tinted shadows with deep falloff (`--shadow-card`, `--shadow-pop`,
`--shadow-panel`). Accent **glows** (`--glow-amber`, `--glow-ember`) bloom on press and
around the active speaker — light, never neon.

**Motion.** Quiet and weighted. `--ease-soft` for UI, `--ease-out` for settles,
`--ease-emph` for a slight overshoot, `--ease`… scene transitions run slow
(`--dur-scene 700ms`): sprites fade + lift, inactive characters **desaturate and dim**
rather than vanish. The advance chevron pulses gently. Respect reduced-motion in
production. No bouncy, no spinning, no infinite decorative loops on content.

**States.** Hover *lightens* a fill (amber→amber-strong, ember→ember-hover) and slides
choices 4px toward the reader; press nudges 1px down + scales 0.985 + blooms a glow.
Focus is a 3px amber ring (`--focus-ring`). Disabled drops to ~45% opacity. Inactive
speakers desaturate to ~55% and dim.

**Layout rules.** Content caps at `--scene-max (1280)`; dialogue/composer at
`--dialogue-max (980)`, centered. Fixed docking: top chrome (title + Tension + icon
buttons) pinned top; the dialogue/interaction dock pinned bottom over the scrim.
Works desktop (16:9) and mobile (portrait) — sprites clamp, panels go full-width.

---

## Iconography

- **Style:** Lucide-style **line icons** — 24×24 viewBox, `stroke-width: 2`, round caps
  and joins, currentColor. They sit comfortably with the warm palette without competing
  with the serif drama. Used for chrome (history, settings, auto-advance, save) and
  small action affordances (examine = eye, reach = hand, draw = sword).
- **Current implementation:** the demo cards and Scene kit draw these icons **inline as
  SVG** in the Lucide idiom. No icon binary/sprite is bundled yet.
- **Recommended set:** [Lucide](https://lucide.dev) (`https://unpkg.com/lucide@latest`)
  — it matches the stroke/round style 1:1. Substitute the closest Lucide glyph for any
  new icon and keep stroke-width 2. **Flagged substitution** — swap for a licensed/owned
  set if Pulse Studios has one.
- **Emoji / unicode as icons:** not used. The colored dot inside a `CueChip` is the one
  glyph-like mark, and it is drawn, not an emoji.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (import-only). Consumers link this.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`.
- `readme.md` — this guide. `SKILL.md` — portable skill front-matter.

**Components** (`components/<group>/` — each has `.jsx` + `.d.ts` + `.prompt.md` + a card)
- `core/` — **Button**, **IconButton**, **Input**
- `dialogue/` — **DialogueBox** (hero), **NamePlate**, **Portrait**
- `cues/` — **CueChip**, **NarrativeText**
- `interaction/` — **ChoiceList**, **PlayerInputBar**, **TensionMeter**

**UI kits** (`ui_kits/`)
- `scene/` — **"The Harbor, After"**: a full, playable click-through scene composing all
  primitives. `index.html` + `sceneScript.js` + `SceneStage.jsx` + `SceneApp.jsx`.

**Foundation cards** (`guidelines/`) — color, type, spacing, motion specimens for the
Design System tab.

---

## Caveats / open questions

1. **Fonts are Google-Fonts substitutes** (Cormorant Garamond, Newsreader, Mulish,
   JetBrains Mono), loaded via CDN — no licensed binaries were provided, so the compiler
   reports 0 bundled fonts. **Please confirm the real type stack** or approve these.
2. **No brand assets** (logo, wordmark, real character art, scene backgrounds) were
   available, so `assets/` is intentionally empty and sprites/portraits use tinted
   placeholders. I don't generate imagery. **Please drop in real art + a logo.**
3. **Icons are inline Lucide-style SVGs**, not an owned set. Confirm Lucide or provide
   the studio's icon library.
4. Aesthetic was chosen from the brief (anime VN · candlelit · tense). If the real game
   skews cooler/sci-fi or higher-fantasy, the token files are the single place to reskin.
