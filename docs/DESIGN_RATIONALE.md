# Design Rationale — Vignette

*A presentation layer for a narrative-RPG scene. Notes on the default, the
creator seams, accessibility, and the trade-offs I made inside the time box.*

---

## 1. The default should feel authored, not assembled

The brief's hardest line is that "someone who does nothing but supply scene
content should get something that looks and feels good out of the box." So the
default — **Classic Stage** — is where I spent most of the composition budget.

- **Two camps facing each other.** The party (Riven, Pell) reads from the left,
  the cultists (Sereth, two thugs) from the right. The dialogue panel leans
  toward the speaker's side, so the geography of the confrontation is legible
  before you read a word.
- **One clear speaker at a time.** The active speaker brightens to full
  saturation and lifts forward with a grounding shadow; everyone else
  desaturates and recedes. The last speaker on each side stays enlarged so the
  scene remembers who's "up," and focus can move between camps without the stage
  reshuffling.
- **Pacing is a first-class material, not an afterthought.** Dialogue reveals
  with a typewriter at a deliberate rate; narration rises and sharpens from
  below; beats cross-fade. Nothing is "dumped." The reveal rate, easing, and
  transition type are all driven by the presentation config, so pacing is a
  design decision a creator can re-tune, not hard-coded animation.
- **Three kinds of beat, three distinct treatments.** Dialogue sits in a
  blurred panel with a name plate. Narration is set apart — centered, italic,
  given vertical air — so scene-setting never blends into spoken lines.
  Performance cues are the part I'm most happy with: they appear on three
  levels — chips on the line ("draws her blade"), expression swaps on the
  portraits chosen by the *verb* in the expression name (a drawn blade "strikes"
  in, a cast "blooms"), and **silent reactions** for the present-but-mute thugs,
  who keep their portraits and a stage-direction without ever taking a line.
  That last one is a direct answer to the brief's note about characters who are
  "present and reacting but not speaking."

## 2. The seam: content, presentation, theme

The core idea is a **three-layer split**, and the whole demo is one scene proving
it — the Director swaps presentations live over the *same* content and the
*same* position in the graph.

```
CONTENT            what happens      scene.ember-altar.json
PRESENTATION       how it's shown    present.{classic-stage,narrative,spotlight}.json
THEME              what it's made of design-system tokens (palette, type, spacing)
```

- **Content** is characters + an ordered graph of beats (narration / dialogue /
  choice), with cues, silent reactions, expression changes, and meter effects.
  It says nothing about looks.
- **Presentation** is the dial-set a creator turns to reshape the *same* content:
  layout, whether sprites show, how dialogue reveals, how narration is treated,
  how cues display, accent usage, transitions, advance behavior.
- **Theme** lives one level down in the Vignette design system, imported
  directly so tokens are single-sourced.

**What I deliberately kept fixed.** Every presentation field is a *closed
enumeration that resolves to a token* — `"font": "narrative"`, `"size": "lg"`,
`"accent": "amber"` — never raw CSS, hex, or font names. A creator can pull the
whole scene to mono accents or swap a narrative serif for the display face, but
they can't inject an unreadable color, a broken font stack, or arbitrary CSS.
This is the line I cared most about: **creators get genuine range, but they
cannot take the experience off-brand or below legibility.** Anything omitted
falls back to a safe default, so a half-specified presentation still renders
well.

## 3. The variants prove the model bends

Two variants pull hard away from the default in different directions:

- **Narrative** — portraits recede to small inline marks, prose carries the
  moment, and beats *stream* into an accumulating manuscript instead of
  replacing one another. This tests the model's flow assumption (beat-at-a-time
  vs. stream) and the role of the portrait (hero vs. footnote).
- **Tense Spotlight** — a single lit column: the speaker's portrait above the
  name and a display-size line, the location pushed back behind a dark wash with
  a warm overhead pool, accents pulled to mono, no meter. The silent thugs
  appear only during the narration that sets the room. This tests stripping the
  presentation back to one focal point while keeping the same beats.

Neither required touching the renderer or the content — only JSON. That's the
evidence the abstraction holds.

## 4. Accessibility

Treated as part of the build, not a pass at the end:

- **Screen readers** get every beat through a polite `aria-live` region that
  carries the full line (speaker + text, or the prompt and its options) the
  moment the beat changes — the visual reveal is decorative.
- **Keyboard** drives everything: J / K / L (back / auto / forward), Enter /
  Space / arrows to advance, number keys to choose. The first option is focused
  when a choice appears; choices are a labeled group with per-option shortcut
  hints.
- **Motion** respects `prefers-reduced-motion`: the typewriter switches to
  instant, the looping background video is suppressed in favor of the still, and
  animation durations collapse.
- **Reach:** visible focus rings, the Director behaves as a real menu
  (Escape / click-outside / `aria-expanded`), and a "click completes the line,
  then advances" rule so a fast tap never skips unread text.
- **Mobile** is a real layout, not a shrink: on phones the stage collapses to
  one lead figure per side (the speaker enlarged), the manuscript portrait and
  gutter compact, and the chrome reflows clear of the centered Director.

## 5. Trade-offs (what the time box cost)

- **One scene, two turns.** I built the model against a single well-presented
  scene rather than a content library, which is what the brief asked for — but
  it means the graph walker, meter system, and branching are proven on a small
  shape.
- **One system, lightly shown.** Tension is the only meter wired end-to-end
  (beats set/nudge it; the default surfaces it). The model accepts multiple
  meters, but I only demonstrate one.
- **Closed enums over open theming.** A creator can't add a brand-new accent or
  a custom layout without a code change. I think that's the right call for
  "can't break it," but it's a real ceiling — see the AI-workflow notes on how
  I'd evolve it for genuinely different genres.
- **Fluid + a breakpoint, not a full responsive system.** Layouts are
  `clamp()`-based with a single narrow breakpoint for the phone-specific
  rearrangements; I didn't build tablet-specific tuning.

If I had more time, the first thing I'd build is a second authored scene in a
different genre to stress the content schema, and a small "theme pack" seam so a
creator could ship a new palette/type set without forking the design system.
