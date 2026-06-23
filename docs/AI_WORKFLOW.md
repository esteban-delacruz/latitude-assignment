# AI Workflow & Interview

> **Working draft.** The technical answers below are grounded in the actual
> build; the lines marked **‹fill in your voice›** are things only I can answer
> truthfully (which tools I used, what I personally cut, my genuine
> proud/unsure). The brief asks for my voice and my thinking, so I'll pass over
> all of this and make the wording mine before submitting.

---

## Where I used AI, and where I didn't

‹fill in your voice — the honest split. As a guide, the work fell into three
phases:›

- **Design system + assets (AI-generated).** The Vignette design system
  (palette, type scale, spacing, component primitives) and the character
  spritesheets + altar background were generated, then curated. ‹Name the tools
  you used and what you kept vs. regenerated.›
- **Composition & systems judgment (human-led).** Which beat types exist, the
  three-layer content/presentation/theme split, what stays a closed enum vs.
  what a creator controls, how focus moves between camps, the silent-reaction
  treatment — these were decisions I made and then used AI to implement against.
- **Implementation (AI-paced, human-steered).** The React/TypeScript renderer
  was built with an AI coding agent, in tight review loops: I'd specify a
  behavior or a fix, read the diff, and correct it. A lot of the polish came
  from me playing the scene, spotting something wrong, and sending it back.

The place I most kept AI *out* was taste calls — composition, hierarchy, pacing,
when "different" stopped being "good." AI is fast at producing plausible layout;
it's not the one who decides the dialogue panel should lean toward the speaker.

## A moment I reworked AI output

The clearest one: while compacting the top chrome for mobile, the agent wrote the
padding as `paddingTop: narrow ? 62 : undefined` on top of a `padding` shorthand.
It looked correct and type-checked. But React serializes an `undefined` style
value as an empty string applied *after* the shorthand, which silently reset the
top padding to `0` on desktop — so the act title and the transport buttons
jumped to the very top edge of the window. The model's mental model of "undefined
means leave it alone" was wrong for the DOM. I caught it by actually looking at
the desktop layout, traced it to the shorthand/longhand ordering, and replaced
the `undefined` with an explicit desktop value.

The lesson I keep relearning with AI: it's confident and locally correct, and the
failures hide in the seams between two correct-looking things (here, a shorthand
and a conditional longhand). The judgment that mattered wasn't knowing React
trivia — it was not trusting "it compiles and looks plausible" and checking the
real thing.

‹Optional: you also caught the thugs appearing on every beat instead of only
during narration, and reactions centering inside the offset text column rather
than on the page — either is a good second example if you want one.›

## The line between system control and creator control

I drew it at **closed enumerations that resolve to design tokens.** A creator
authors content JSON and presentation JSON, and every visual field is a role —
`"font": "narrative"`, `"size": "lg"`, `"accent": "amber"`, `"layout":
"spotlight"` — that the runtime maps to a token. There is no field anywhere for
raw CSS, a hex color, or a font name.

I chose this because the brief's real test isn't "can a creator change things,"
it's "can a creator change things *without breaking the experience*." Tokens are
the guard rail: a creator can pull the scene to mono accents, swap layouts, or
restyle dialogue, and it stays legible and on-brand because every value they can
pick was pre-vetted by the design system. Theme itself (the token set) sits one
layer below presentation and is fixed — creators turn dials, they don't repaint
the car. Anything they leave unspecified inherits a safe default, so a
half-authored presentation still renders well rather than collapsing.

## Horror creator vs. children's-storybook creator

**What breaks first: the theme.** The whole token set is one mood — warm
near-black ink, candlelit amber/ember accents, gothic serifs. A horror creator is
mostly *fine* (it bends dark and tense already; Tense Spotlight is halfway
there). A children's-storybook creator is the one that breaks: there's no bright,
soft palette, no rounded friendly type, and the system can't express them because
accents and fonts are closed enums over a single token set. Two more things lean
toward conflict: the **tension meter** assumes adversarial stakes, and the
**cue-verb animations** key off combat words (`draw`, `blade`, `strike`, `rage`),
so a gentle "hugs the bear" cue would fall through to the neutral settle.

**How I'd evolve it:** add a **theme-pack layer** above presentation — a
swappable token set (a second design-system instance) so the same content +
presentation can render in "storybook" or "grimdark" without touching the
renderer. Then make the two conflict-flavored assumptions content-defined rather
than baked: meters become a named, optional list the content declares (a
storybook might track "courage," or nothing), and the cue→animation mapping moves
into the theme/preset so each genre supplies its own vocabulary. The content
schema barely changes; the genre lives in theme + preset, which is exactly where
the seam already is.

## What I cut, and what I'd build first with more time

**Cut for time:** ‹fill in your voice›. From the build, the honest list is — a
second authored scene in a different genre; multiple meters (only Tension is
wired end-to-end); richer transitions and any audio; tablet-specific responsive
tuning; and a creator-facing editor (you author JSON by hand today).

**Build first with more time:** a second scene in a different genre to stress the
content schema, and the theme-pack seam above — those two together are what would
actually prove the abstraction generalizes beyond one mood.

## One choice I'm proud of, one I'm unsure about

**Proud of:** the silent-reaction treatment for the thugs, and more broadly that
the content/presentation seam genuinely holds — the same scene plays as a staged
VN, an accumulating prose manuscript, and a stripped spotlight with no renderer
changes, only JSON. ‹Make this yours.›

**Unsure about:** ‹fill in your voice›. My honest candidate: the closed-enum
ceiling. It's the right call for "can't break it," but it's also the thing that
makes the children's-storybook case hard, and I keep going back and forth on
whether I drew that line a notch too conservative. ‹Or pick the mobile
choice-composition / Director-as-preview-tool if those sat less settled for you.›
