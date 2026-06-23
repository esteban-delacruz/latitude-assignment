---
name: vignette-design
description: Use this skill to generate well-branded interfaces and assets for Vignette — the candlelit, anime-leaning visual-novel "character interaction scene" layer for a narrative-RPG framework (Pulse Studios). Covers design guidelines, colors, type, fonts, and the scene UI kit + components for prototyping dialogue boxes, performance cues, choices, and player input.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out
and create static HTML files for the user to view. If working on production code, you can
copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to
build or design, ask some questions, and act as an expert designer who outputs HTML
artifacts _or_ production code, depending on the need.

## Quick map
- `styles.css` — link this one file to get every token + webfont.
- `tokens/` — colors (warm candlelit ramp + 6 speaker accents), typography (4 families),
  spacing/radii/shadows/motion.
- `components/` — `core/` (Button, IconButton, Input), `dialogue/` (DialogueBox, NamePlate,
  Portrait), `cues/` (CueChip, NarrativeText), `interaction/` (ChoiceList, PlayerInputBar,
  TensionMeter). Each has a `.prompt.md` with usage.
- `ui_kits/scene/` — a full playable scene; the best reference for composing the system.

## Brand in one breath
Classic visual novel, anime-leaning, warm candlelight, tense/dramatic. Bottom dialogue
box with speaker name plate + portrait; performance cues as small color-coded chips;
player types a line or command and taps action buttons. Serif drama (Cormorant Garamond /
Newsreader), sans chrome (Mulish), mono commands (JetBrains Mono). Curly quotes,
lowercase verb-first cues, no emoji.
