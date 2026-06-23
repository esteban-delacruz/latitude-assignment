# Scene UI Kit — "The Harbor, After"

A **JSON-driven** recreation of a Vignette character-interaction scene. The same scene
content is rendered through three swappable **presentation** modes — proving the seam
between *what happens* and *how it's shown*.

## Run
Open `index.html` (serve over http — it `fetch`es the JSON). It loads `../../styles.css`
+ `../../_ds_bundle.js`, then the player, then the data.

## The model — see `scene.schema.md`
- **Content** (`data/scene.harbor.json`) — characters (with the Riven spritesheet keyed
  by expression) + ordered, id-addressable **beats**: `narration`, `dialogue` (with
  performance `cues`), and a branching `choice` (branches at `b4`, reconverges at `b6`).
- **Presentation** (`data/present.*.json`) — how it plays/looks. Three shipped variants:
  - `present.visual-novel.json` — sprites flank, speaker brightens, blurred dialogue
    panel, cue chips, Tension meter, typewriter, cross-fades.
  - `present.narrative.json` — portraits recede to inline marks, prose **streams** into a
    manuscript, cues become italics, no meter. Interactive-fiction feel.
  - `present.spotlight.json` — solo speaker on the void, display-size lines, hard cuts,
    accents pulled to mono, Tension on a rail. Stark.
- **Theme** lives below, in the design-system tokens — configs reference *roles*
  (`"amber"`, `"narrative"`), never raw color/CSS, so nothing can go off-brand.

## Try the seam
Use the **Director** control (top-center) to switch presentation **live, mid-scene** —
content position and meters are preserved while the entire look + flow changes.

## Files
| File | Role |
|---|---|
| `index.html` | Mount: loads bundle + player, fetches JSON, renders |
| `data/*.json` | The creator-authored content + presentation configs |
| `scene.schema.md` | The model documentation |
| `player/runtime.jsx` | Role→token resolution, text reveal, sprite figure |
| `player/SceneFrame.jsx` | Presentation-driven scaffold (bg, sprites, chrome, meter, dock) |
| `player/ScenePlayer.jsx` | Engine: graph walk, meters, Director, per-layout dock |

## Notes
- Real character art: `assets/characters/riven/*.png` (cropped from the supplied
  spritesheet). The player `sael` has no art and renders a tinted-initial placeholder.
- Cosmetic recreation: persistence and command parsing are out of scope.
