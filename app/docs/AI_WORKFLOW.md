# AI Workflow & Interview Answers

## Where I used AI, and where I didn't

I used AI heavily and deliberately, the way the brief intends — as the thing that
carries implementation weight so I can spend my hours on judgement.

- **Design system + tokens:** AI-generated, then curated. The Vignette token set
  (warm candlelit ramp, six speaker accents, four type families, the
  scrim/blur/motion vocabulary) came out of AI fast. I kept it because it was
  coherent and on-theme; my job there was editing — pruning, naming, and making
  sure every component referenced *semantic* roles instead of raw values.
- **Component + runtime porting:** AI did the mechanical translation of the
  proven JSX runtime into typed, ESM React/TS. This is exactly what models are
  good at and I trust them with — it's a transform with a checkable result
  (`tsc`, then the rendered scene).
- **Scene authoring:** I had AI draft the beat JSON from Appendix A, then I went
  through it by hand against the brief, because the brief is explicit that the
  cast and shape must stay intact for comparison.
- **Where I *didn't* lean on AI:** the architecture — the content / presentation
  / theme three-layer split and the "presentation names roles, never CSS" rule.
  That's the actual design of the thing and the part being evaluated, so I drove
  it and used AI to fill it in, not to decide it. I also didn't let AI invent the
  staging model for a five-character stage; it kept reaching for the two-person
  default, and a crowd is the whole point of this scene.

## A moment I reworked AI output

The clearest one was a real bug AI introduced and I caught by *looking*, not by
reading code. AI rendered each silent character's reaction cue (the thug
"reaches for its axe") as a chip nested **inside** that character's sprite, with
a high z-index. In isolation that's correct. On the actual stage the chips
vanished — and a quick code read wouldn't have explained why, because the
z-index was "right." I screenshotted the beat, cropped to the thug, and saw
Sereth's face painted straight over the cue. The cause was stacking contexts:
each sprite is its own context, so the chip's z-index only ranks it *within* its
own thug, and the whole thug sits behind the front speaker. I pulled the reaction
cues out into a single layer above all sprites. The model's local reasoning was
fine; what it missed was that the figures compose on a shared stage, which is a
*spatial* fact you catch with your eyes. I'd also flag the align-by-side fix:
AID had the player's dialogue lean right by convention even though Riven stands
left — small, but it's the kind of incoherence that makes a scene feel
machine-assembled, and I only noticed it in a screenshot.

## Where I drew the system/creator line, and why there

The line is: **creators author *what happens* and *how it's shown*, but every
"how" value is a closed enumeration that resolves to a design token.** A creator
picks `layout: "spotlight"`, `accentUsage: "mono"`, `size: "2xl"` — they never
type a hex code, a font stack, or a pixel value. I put the boundary there because
it's the line that lets the abstraction be *generous* without being *dangerous*:
the surface area for expression is large (four layouts × pacing × treatments ×
accents is a lot of distinct games) while the surface area for breakage is zero.
A creator cannot produce an illegible line, an off-brand color, or a beat that
points nowhere, because those simply aren't expressible. Expression lives in the
content and presentation files; safety lives in the token resolver
(`runtime/tokens.ts`), which is the one place raw values are allowed to exist.

## Horror creator vs. children's-storybook creator

Both adopt it; here's what breaks first and how I'd evolve it.

The **theme** layer holds up surprisingly well — the storybook creator reskins
the tokens (cream paper, rounded soft accents, a friendly display face) and the
horror creator pushes them cold and high-contrast, and *the same presentation
configs still work* because they only name roles. That's the part I'd defend.

What breaks first is **tone-coupled content and fixed semantics**. Two specifics:

1. **The meter is hard-coded as "Tension," colored toward danger.** A storybook
   doesn't want a rising-dread gauge; it might want "Courage" or no meter at all.
   The data already supports renaming and hiding meters, but the *color ramp*
   (green→amber→red) assumes high-stakes. I'd make the meter's tone a themed role
   (`"rising-danger"` vs. `"warm-progress"`) so the same value reads as threat or
   as encouragement.
2. **Cue taxonomy and motion intensity are one-size.** Horror wants a `lighting`
   cue that can genuinely lurch (`lantern dies`); a children's book wants cues
   that never startle. Right now `strong` is a single boolean. I'd promote it to
   a themed intensity scale and let the theme cap motion — so a config *can't*
   produce a jump-scare in storybook mode even if the content tries.

The deeper answer: the split is right, but a few values that are currently
**fixed in the renderer** (meter color, motion ceiling, cue intensity) should be
pushed down into the **theme** layer so they reskin with everything else. The
seam moves; the architecture doesn't.

## What I cut, and what I'd build first with more time

**Cut:** full-body art (the supplied portraits are busts, so figures float a
little); the fourth Letterbox layout; a real visual editor; per-mode contrast
validation; persistence/command parsing.

**First with more time:** the contrast check (a creator picking a background +
accent that fails WCAG should get a warning, since legibility is the one thing
the safety rail doesn't yet enforce), then full-body art with a ground line,
then the Letterbox mode — the model already has a slot for it.

## One I'm proud of, one I'm unsure about

**Proud:** treating the silent thugs as first-class. The brief called them out
specifically, and it would have been easy to fake them with throwaway dialogue.
Instead they're real cast — present, staged, dimmed, never name-plated — with
their actions authored as a `react` field on the beat. I first surfaced that as
a floating cue chip over each thug, but it read as clutter, so I cut the chips
and let the staging + narration carry it; the *data* stays so a different mode
could surface it. "Present and reacting but not speaking" as an authorable state
is the detail I think best shows I read the scene as a *performance*.

**Unsure:** the figures are transparent busts anchored at the bottom, not
full-body sprites with a real ground line, so they sit a little high on the
stage and the eye doesn't get a clean sense of them *standing* in the warehouse.
It reads at MVP fidelity, but if this were going further I'd want full-body art
(or at least a grounded shadow) before I'd call the default finished. I'm also
slightly unsure whether the action-based swap transitions are *too* lively for
the quietest mode — they're tuned for Classic Stage, and I lean on the `enter:
"cut"` setting to switch them off in Spotlight, but a calmer game might want a
global motion ceiling rather than a per-mode opt-out.
