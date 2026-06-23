# Design Rationale

## What I was solving for

Two things had to be true at once: the **default** had to feel composed and
intentional out of the box — something a writer who only supplies content would
be happy to ship — and the **model** underneath had to bend cleanly to a
genuinely different game without anyone rewriting the component. I treated those
as one problem, because the seam between them is where this either holds together
or leaks.

## The default: Classic Stage

I picked the classic visual-novel staging as the default because the brief's own
scene demands it. The Ember Altar has five bodies in the room — two heroes, a
caster, two thugs — and it deliberately *moves focus around* between them. A
mode that can hold a crowded stage and still make one speaker unambiguous is the
one that proves the hardest requirement, so it earns the default slot.

The composition decisions that carry it:

- **Two clusters, not a line-up.** Party stands stage-left, cultists stage-right,
  the altar burning between them. `side` in the content drives this. The first
  character in each cluster is largest and front; the rest recede and dim, so
  five figures read as *two sides* instead of five competing busts.
- **One speaker, never ambiguous.** The most-recent speaker on *each* side stays
  enlarged and forward — so the party's last voice and the cultists' last voice
  both hold presence across the altar — while the rest of that side recedes
  (only one figure per side is ever large at a time, so they never blend). The
  *current* speaker additionally lights up: full saturation, an accent glow
  centered on the bust, and their name plate leaning to their side. When a
  back-row character speaks (Pell), they grow and come forward and the previous
  speaker recedes. Each cutout casts a directional separation shadow onto the
  figure behind it. Attention is a staging decision, not a label.
- **Three distinct beat types.** Dialogue sits in a blurred panel that floats
  over the art. Narration breaks to centered italic prose — a different texture,
  so "the warehouse reeks of cold ash" never reads like someone said it.
  Performance cues are small color-coded chips (`draws her blade`,
  `flames roar upward`) so the scene reads as *performed*, not transcribed.
- **Pacing is deliberate.** Dialogue types out; narration cross-fades; the
  Tension meter climbs as the confrontation escalates and Sereth's portrait
  swaps from *casting* to a *manic* laugh to *rage* at the altar. The motion is
  quiet and weighted — no bounce, nothing decorative looping over content.
- **Expression swaps perform the action.** When a character changes portrait,
  the transition is read from the action in the expression name: drawing a blade
  or raging *strikes* in with a recoil; casting fire *blooms* from a flash; a
  shock *jolts*. It's keyed off the data, not hand-wired per beat, so a creator
  naming an expression `riven-combat` gets the strike for free — the system
  carries the theatricality.
- **Silent characters still perform.** The thugs never get a name plate or a
  line. They stand on the stage, dim and present, and the narration carries
  their action on the focus-shift beats (`the two thugs straighten and reach for
  the axes at their belts`). Their stage-directions are still authored as a
  first-class field (`react`) rather than faked with dialogue, so a creator can
  surface them however a mode wants — the default just keeps the staging quiet.

## The seam: what creators control vs. what's fixed

I split the authoring surface into three layers and drew hard lines between them.

**Content** (`scene.*.json`) — the writer's document. Characters and the ordered
beats of narration, dialogue, cues, and one branch. No look in it at all.

**Presentation** (`present.*.json`) — the director's document. Layout, pacing,
which treatments apply. Swapping this file restyles the scene with zero edits to
a word of content. The three shipped modes (Classic Stage / Narrative /
Spotlight) are *only* this file changing.

**Theme** — the design-system tokens, one level lower. Presentation never names a
color or a font; it names a **role** (`"amber"`, `"narrative"`, `"lg"`) that
resolves to a token. That single rule is the safety rail: a creator can build a
wildly different mode, but every value they can set is a closed enumeration that
maps to an on-brand token, and anything unrecognized falls back to a safe
default. They can reshape the experience; they can't inject raw CSS, an
illegible font size, or an off-brand color, and they can't render a broken beat.

Where I drew the line, concretely: **expression is content, scale is
presentation.** The fact that Sereth smiles is in the beat (`cast`/`portrait`);
whether that smile fills the screen (Spotlight) or shrinks to a 42px circle in
the margin (Narrative) is in the presentation. Same for cues — *that* a character
draws a blade is authored; whether it shows as a chip, an italic aside, or hides
entirely is the director's call.

## Accessibility

- **Reduced motion** is honored everywhere: the typewriter reveal switches to
  instant and CSS animations collapse under `prefers-reduced-motion`, so the
  scene is fully playable without motion.
- **Keyboard:** Space / Enter / → advance; choices are real `<button>`s; focus
  shows a 3px amber ring.
- **Legibility over art:** dialogue never drops below ~17px, hit targets meet
  44px, and UI always floats on protection scrims/blur so text stays readable
  over the busy altar background.
- **Color is never the only signal:** the speaker is marked by brightness, glow,
  *and* a name plate — not hue alone — and cue kinds carry a label, not just a
  colored dot.

## Trade-offs I made for the four hours

- **Transparent busts, not full-body cut-outs.** The portraits are clean
  head-and-shoulders cutouts anchored at the bottom with a soft fade where the
  chest meets the scrim. They read well, but they're busts — the figures sit a
  little higher than true full-body sprites with a ground line would.
- **One scene, three modes.** I invested in the *model* bending cleanly over the
  exact brief scene rather than building a content library or a command parser.
- **Letterbox cut.** I scoped a fourth "letterbox cinema" mode out of this pass
  to keep the three I shipped sharp; the model already has a clean slot for it.
- **Branch breadth.** The choice has three options that reconverge — enough to
  prove branching and meter effects without ballooning the content.

## What I'd build next

Full-body art with a proper ground line; the Letterbox mode; a tiny per-mode
contrast check so a creator gets a warning if a chosen background + accent dips
under WCAG; and lifting "what's authorable" into a small visual editor so a
creator never has to see JSON at all.
