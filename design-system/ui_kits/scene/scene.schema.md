# Vignette Scene Model — creator-facing JSON

Two documents drive every scene. They are deliberately separate so a creator can
restyle a scene without touching its writing, and rewrite a scene without touching its
look. The renderer is the only thing that reads both.

```
 CONTENT  (what happens)            PRESENTATION  (how it is shown)
 scene.harbor.json          ×       present.visual-novel.json
                                    present.narrative.json
                                    present.spotlight.json
            \________ ScenePlayer(content, presentation) ________/
```

A third concern — **theme** (palette, fonts, spacing) — lives one level lower in the
design-system tokens (`/styles.css`). Presentation references *roles* ("narrative" font,
"amber" accent), never raw hex, so a re-skin of the tokens flows through every scene and
every mode for free.

---

## 1. Content — `scene.harbor.json`

What is said, by whom, in what order. A creator writes this and nothing about the look.

```jsonc
{
  "id": "harbor-after",
  "act": "Act II",
  "title": "The Harbor, After",
  "player": "sael",            // which character the player embodies
  "start": "b1",               // first beat id
  "meters": [                  // scene state a creator can name + seed
    { "id": "tension", "label": "Tension", "value": 34, "max": 100 }
  ],
  "characters": {
    "riven": {
      "name": "Riven", "title": "Sellsword",
      "accent": "amber",       // a speaker-accent ROLE, not a color
      "portraits": {           // expression key -> art (the spritesheet)
        "default": "...", "intense": "...", "whispering": "...",
        "command": "...", "blade": "...", "wounded": "..."
      }
    },
    "sael": { "name": "Sael", "title": "You", "accent": "azure", "portraits": {} }
  },
  "beats": [ /* ordered, id-addressable */ ]
}
```

### Beat types
| `type` | Fields | Renders as |
|---|---|---|
| `narration` | `text`, `next` | a non-dialogue prose beat (scene/action) |
| `dialogue` | `speaker`, `portrait`, `text`, `cues[]`, `set`, `next` | a spoken line |
| `choice` | `speaker`, `prompt`, `options[]` | a branch point |

- **`portrait`** picks an expression key from that character's `portraits`. The *art* is
  content; how large it is shown (or whether at all) is presentation.
- **`cues`** are authored performance notes: `{ "label": "draws the blade", "kind":
  "movement", "strong"?: true }`. `kind ∈ gesture | mannerism | emotion | movement |
  lighting | sound | beat`. Whether they show as chips, inline italics, or hide entirely
  is presentation.
- **Branching** (`choice.options[]`): each option has `{ id, label, hint?, tone?,
  effects?, goto }`. `goto` is a beat id; `effects` nudges meters (`{ "tension": 22 }`).
  Non-choice beats use `next` (a beat id, or `null` to end). This scene branches at `b4`
  and reconverges at `b6`.
- **`set`** on a beat hard-sets meters when the beat is entered (`{ "tension": 88 }`).

### Fixed (creators cannot break it)
Beat ids must resolve; `kind`/`tone`/`accent` are closed enumerations mapped to tokens;
meters clamp to `0..max`. Unknown enum values fall back to a safe default rather than
rendering raw.

---

## 2. Presentation — `present.*.json`

How the same content plays and looks. Swapping this file is the whole demo of the seam.

```jsonc
{
  "id": "visual-novel",
  "name": "Visual Novel",
  "layout": "stage",            // stage | prose | spotlight  (the big switch)
  "flow": "beat",               // beat (one at a time) | stream (accumulating manuscript)
  "background": { "style": "scene|paper|void", "vignette": true, "tint": "#2c2233" },
  "sprites": { "show": true, "scale": 1, "dimInactive": true,
               "soloSpeaker": false, "enter": "fade-rise|fade|cut" },
  "nameplate": { "show": true, "style": "plate|inline|overline" },
  "dialogue": { "font": "narrative|display|ui", "size": "md…2xl",
                "container": "panel|card|bare", "insetPortrait": false,
                "reveal": "typewriter|fade|instant", "revealSpeed": 42 },
  "narration": { "treatment": "block|inline|fullscreen", "font": "…", "size": "…" },
  "cues": { "display": "chips|chips-strong|inline|hidden", "position": "above|below|after" },
  "choices": { "style": "list|prose" },
  "meters": { "show": true, "placement": "top|rail" },
  "chrome": { "show": true, "title": true },
  "accentUsage": "full|mono",
  "transition": { "type": "fade|cut", "duration": 420 },
  "advance": { "trigger": "click", "auto": false, "autoDelay": 2600 }
}
```

### The three shipped variants
- **Visual Novel** (`present.visual-novel.json`) — the default. Sprites flank the stage,
  speaker brightens / others dim, dialogue in a blurred panel with a name plate, cues as
  chips, Tension meter up top, slow typewriter, cross-fades.
- **Narrative** (`present.narrative.json`) — portraits recede to a small inline mark,
  prose carries it, beats **stream** into an accumulating manuscript, cues become inline
  italics, no meter. Interactive-fiction feel.
- **Tense Spotlight** (`present.spotlight.json`) — `soloSpeaker` against a black void,
  display-size lines, name as an overline, hard **cuts**, accents pulled to **mono**,
  Tension on a thin rail. Stark and high-contrast.

### Fixed (creators cannot break it)
`layout`, `font`, `size`, `reveal`, etc. are closed enumerations resolved to tokens —
a creator can't inject arbitrary CSS, fonts, or colors, so every mode stays on-brand and
legible. Anything omitted inherits a safe default.
