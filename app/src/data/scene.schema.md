# Vignette Scene Model — the creator-facing JSON

Two documents drive every scene. They are deliberately separate so a creator
can **restyle a scene without touching its writing**, and **rewrite a scene
without touching its look**. The renderer is the only thing that reads both.

```
 CONTENT  (what happens)              PRESENTATION  (how it is shown)
 scene.ember-altar.json        ×      present.classic-stage.json   (default)
                                      present.narrative.json
                                      present.spotlight.json
            \____________ ScenePlayer(content, presentation) ____________/
```

A third concern — **theme** (palette, fonts, spacing) — lives one level lower,
in the design-system tokens (`/design-system/styles.css`). Presentation
references *roles* (`"narrative"` font, `"amber"` accent), never raw hex, so a
re-skin of the tokens flows through every scene and every mode for free.

The TypeScript types in [`src/types.ts`](../types.ts) are the authoritative,
commented version of everything below.

---

## 1. Content — `scene.ember-altar.json`

What is said, by whom, in what order. A writer edits this and nothing about the
look.

```jsonc
{
  "id": "ember-altar",
  "act": "Act I",
  "title": "The Ember Altar",
  "player": "riven",                 // which character the player embodies
  "start": "b1",                     // first beat id
  "background": "/assets/altar-background.png",
  "meters": [                        // named scene state the creator seeds
    { "id": "tension", "label": "Tension", "value": 22, "max": 100 }
  ],
  "characters": { /* id -> Character */ },
  "beats": [ /* ordered, id-addressable */ ]
}
```

### Characters

```jsonc
"sereth": {
  "name": "Adept Sereth",
  "title": "Fire Cultist",
  "accent": "violet",            // a speaker-accent ROLE, not a color
  "side": "foe",                 // "party" (stage left) | "foe" (stage right)
  "silent": false,              // true = present + reacting, never name-plated
  "sprite": {
    "cutout": true,              // transparent art (rendered clean); false = edge-masked
    "portraits": {               // expression key -> image (relative to src/assets)
      "casting":  "sereth/sereth-casting.png",
      "smirk":    "sereth/sereth-smirk.png",
      "rage":     "sereth/sereth-rage.png"
    }
  }
}
```

- **`side`** clusters the cast: `party` characters stand at stage left, `foe`
  at stage right, ordered as declared (first = front, the rest recede + dim).
- **`silent`** marks present-but-non-speaking characters (the two thugs). They
  stand, dim, and react — but never take a name plate or a line.
- **`sprite.portraits`** keys each expression to its own image. Paths are
  resolved out of `src/assets/` (Vite hashes them on build). `cutout: true` is
  transparent art rendered clean; `cutout: false` is flat-background art that
  gets edge-masked so it melts into the scene. A character with no sprite, or a
  missing image, falls back to a tinted-initial monogram. The first expression
  in the map is the character's idle pose.
- **Expression swaps animate by *action*.** When a beat changes a character's
  expression, the transition is chosen from the expression name: `combat` /
  `draw` / `glare` / `rage` *strike* in; `casting` *blooms* from a flash;
  `shock` *jolts*; everything else settles softly. (Naming an expression
  `riven-combat` is enough to get the strike — no per-beat wiring.)

### Beat types

| `type` | Fields | Renders as |
|---|---|---|
| `narration` | `text`, `next` | a non-dialogue prose beat (scene / action) |
| `dialogue`  | `speaker`, `portrait`, `text`, `cues[]`, `set`, `next` | a spoken line |
| `choice`    | `speaker`, `prompt`, `options[]` | a branch point |

Shared optional fields on **any** beat:

- **`set`** — hard-sets a meter when the beat is entered: `{ "tension": 100 }`.
- **`cast`** — updates the *expression* of non-speakers as the beat lands:
  `{ "sereth": "low_laugh" }`. (Whose face changes is content; how big it shows
  is presentation.)
- **`react`** — authors a short stage-direction for a present-but-silent
  character: `{ "thug1": "hauls its axe free" }`. It records what a non-speaker
  does on a beat; a presentation may surface it (a caption, an expression swap)
  or, like the default Classic Stage, simply keep the thugs present and staged
  (dimmed, no name plate) and let the prose carry the action.

**Cues** are authored performance notes:
`{ "label": "draws her blade", "kind": "movement", "strong"?: true }`, where
`kind ∈ gesture | mannerism | emotion | movement | lighting | sound | beat`.
Whether they show as chips, inline italics, or hide entirely is presentation.

**Branching** — `choice.options[]` each have
`{ id, label, hint?, tone?, effects?, goto }`. `goto` is a beat id; `effects`
nudges meters (`{ "tension": 16 }`); `tone ∈ neutral | bold | risk` tints the
option. Non-choice beats use `next` (a beat id, or `null` to end). The Ember
Altar branches at `b6` and reconverges at `b8`.

### Fixed (a creator cannot break it)
Beat ids must resolve; `kind` / `tone` / `accent` / `side` are closed
enumerations mapped to tokens; meters clamp to `0..max`. Unknown enum values
fall back to a safe default rather than rendering raw.

---

## 2. Presentation — `present.*.json`

How the same content plays and looks. Swapping this file is the whole demo of
the seam.

```jsonc
{
  "id": "classic-stage",
  "name": "Classic Stage",
  "layout": "stage",            // stage | prose | spotlight  (the big switch)
  "flow": "beat",               // beat (one at a time) | stream (manuscript)
  "background": { "style": "scene|paper|void", "vignette": true, "tint": "#2c2233" },
  "sprites":   { "show": true, "scale": 1, "dimInactive": true,
                 "soloSpeaker": false, "enter": "fade-rise|fade|cut" },
  "nameplate": { "show": true, "style": "plate|inline|overline" },
  "dialogue":  { "font": "narrative|display|ui", "size": "sm…3xl",
                 "container": "panel|card|bare",
                 "reveal": "typewriter|fade|instant", "revealSpeed": 42 },
  "narration": { "treatment": "block|inline|fullscreen", "font": "…", "size": "…" },
  "cues":      { "display": "chips|chips-strong|inline|hidden", "position": "above|below|after" },
  "choices":   { "style": "list|prose" },
  "meters":    { "show": true, "placement": "top" },
  "chrome":    { "show": true, "title": true },
  "accentUsage": "full|mono",
  "transition":  { "type": "fade|cut", "duration": 420 },
  "advance":     { "trigger": "click", "auto": false, "autoDelay": 2600 }
}
```

### The three shipped variants
- **Classic Stage** (`present.classic-stage.json`) — the default. Both clusters
  flank the stage over the altar art; the speaker brightens and the rest
  desaturate; dialogue in a blurred panel with a name plate; cues as chips;
  Tension up top; slow typewriter; cross-fades.
- **Narrative** (`present.narrative.json`) — portraits recede to a small inline
  mark, prose carries it, beats **stream** into an accumulating manuscript on
  parchment, cues become inline italics, no meter. Interactive-fiction feel.
- **Tense Spotlight** (`present.spotlight.json`) — a single lit column centered
  in frame: the speaker's portrait above the name and a display-size line, the
  location pushed back behind a dark wash with a warm overhead pool. Hard
  **cuts**, accents pulled to **mono**, no meter. The silent thugs appear only
  during narration. Stark and high-contrast.

### Fixed (a creator cannot break it)
`layout`, `font`, `size`, `reveal`, `accentUsage`, etc. are closed enumerations
resolved to tokens — a creator can't inject arbitrary CSS, fonts, or colors, so
every mode stays on-brand and legible. Anything omitted inherits a safe default.

> **Deferred:** a `letterbox` layout (film bars, dialogue in the margin) is
> planned as a fourth variant; the model already accommodates it as another
> closed `layout` value.

---

## 3. Author your own

### A) Write a scene

This is a **complete, runnable** scene — copy it to `src/data/scene.my-scene.json`.
It uses no image assets: characters without a `sprite` render as a tinted-initial
monogram, so you can start writing before you have art.

```jsonc
{
  "id": "lamp-room",
  "act": "Prologue",
  "title": "The Lamp Room",
  "player": "ada",                 // the character the player embodies
  "start": "b1",                   // first beat
  "characters": {
    "ada": { "name": "Ada", "accent": "amber",  "side": "party" },
    "vex": { "name": "Vex", "accent": "violet", "side": "foe" }
  },
  "beats": [
    { "id": "b1", "type": "narration",
      "text": "A single lamp throws long shadows across the records room.",
      "next": "b2" },

    { "id": "b2", "type": "dialogue", "speaker": "vex",
      "text": "“You shouldn’t have come alone.”",
      "cues": [{ "label": "steps out of the dark", "kind": "movement" }],
      "next": "b3" },

    { "id": "b3", "type": "choice", "speaker": "ada",
      "prompt": "How does Ada answer?",
      "options": [
        { "id": "calm",  "label": "“Lower the knife and we talk.”", "tone": "neutral", "goto": "b4_calm" },
        { "id": "press", "label": "“Then neither should you.”",     "tone": "risk",    "goto": "b4_press" }
      ] },

    { "id": "b4_calm",  "type": "dialogue", "speaker": "vex",
      "text": "“…Talk, then. Quickly.”", "next": null },

    { "id": "b4_press", "type": "dialogue", "speaker": "vex",
      "text": "“Brave. Let’s see how long that lasts.”", "next": null }
  ]
}
```

Rules you can rely on while authoring:
- Every `next` / `goto` must name a real beat `id`; use `"next": null` to end.
- `accent` is a role (`amber | rose | violet | teal | sage | azure`); `side` is
  `party | foe`. Unknown values fall back safely rather than breaking.
- To give a character art, add `"sprite": { "cutout": true, "portraits": {
  "neutral": "ada/ada-neutral.png", "rage": "ada/ada-rage.png" } }` under the
  character (paths relative to `src/assets/`), then reference an expression on a
  beat with `"portrait": "rage"`. The first expression listed is the idle pose.
- Optional extras: seed `meters` on the scene and nudge them per beat with
  `set` / option `effects`; change a non-speaker's face with `cast`; give a
  silent character a stage-direction with `react`.

### B) Write a presentation

The smallest presentation that renders the stage with figures:

```jsonc
{
  "id": "my-mode",
  "name": "My Mode",
  "layout": "stage",            // stage | prose | spotlight
  "sprites": { "show": true }   // stage layouts need this to place figures
}
```

Everything you omit inherits a safe default (typewriter dialogue, name plates,
cue chips, cross-fades, click-to-advance), so you only specify what you want to
change. Re-skinning is just turning dials — e.g. `"accentUsage": "mono"`,
`"dialogue": { "reveal": "instant" }`, `"transition": { "type": "cut" }`. See the
three shipped presets for fuller examples; the field menu is in §2 above.

### C) Wire them up

Register your files in [`src/main.tsx`](../main.tsx):

```ts
import myScene from "./data/scene.my-scene.json";
import myMode  from "./data/present.my-mode.json";

const content = myScene as unknown as SceneContent;

// Key order = Director menu order.
const presentations: Record<string, Presentation> = {
  "my-mode": myMode as unknown as Presentation,
  // …keep or drop the shipped presets as you like
};
```

The mode shown on load is `initialPresentId` on the `<ScenePlayer>` (a few lines
down) — point it at your key (`initialPresentId="my-mode"`); if it doesn't match
a key, it falls back to the first one in the map.

Run `npm run dev` and your scene plays in your mode, switchable against any other
registered presentation via the Director. Content and presentation stay fully
independent: the same `scene.my-scene.json` plays in `stage`, `prose`, or
`spotlight` with no edits to a single line of writing.
