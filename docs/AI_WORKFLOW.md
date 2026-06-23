# AI Workflow & Interview Answers

## Where I used AI, and where I didn't

- **Design system + tokens:** AI-generated via Claude Design, then curated. The Vignette token set
  (warm candlelit ramp, six speaker accents, four type families, the
  scrim/blur/motion vocabulary) came out of AI fast. I kept it because it was
  coherent and on-theme; my job there was editing: pruning, naming, and making
  sure every component referenced *semantic* roles instead of raw values.
- **Component + runtime porting:** AI did the mechanical translation of the
  proven JSX runtime into typed React/TS. This is exactly what models are
  good at and I trust them with.
- **Scene authoring:** I had AI draft the beat JSON from Appendix A, then I went
  through it by hand against the brief, because the brief is explicit that the
  cast and shape must stay intact for comparison.
- **Where I *didn't* lean on AI:** The content / presentation
  / theme three-layer split and the "presentation names roles, never CSS" rule.
  The overall UI/UX decisions, initial wireframes, and final design review were all by hand.

## A moment I reworked AI output

Any initial scaffolding the AI had to make decisions about because I wasn't as explicit, for example, transition animations for both character portraits and text, were implemented poorly. They were very barebones and didn't capture the feel I was going for. I had to work with the AI several times and had to tweak timing + CSS placement several times.

## Where I drew the system/creator line, and why there

The line is: **creators author *what happens* and *how it's shown*, but every
"how" value is a closed enumeration that resolves to a design token.** A creator
picks `layout: "spotlight"`, `accentUsage: "mono"`, `size: "2xl"`. They never
type a hex code, a font, or a pixel value. I put the boundary there because
it's the line that lets the abstraction be *generous* without being *dangerous*:
the surface area for expression is large (four layouts × pacing × treatments ×
accents is a lot of distinct games) while the surface area for breakage is zero.
A creator cannot produce an illegible line, an off-brand color, or a beat that
points nowhere, because those simply aren't expressible. Expression lives in the
content and presentation files; safety lives in the token resolver
(`runtime/tokens.ts`), which is the one place raw values are allowed to exist.

## Horror creator vs. children's-storybook creator

Both adopt it; here's what breaks first and how I'd evolve it.

The **theme** layer holds up well. The storybook creator reskins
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
   a themed intensity scale and let the theme cap motion, so a config *can't*
   produce a jump-scare in storybook mode even if the content tries.

## What I cut, and what I'd build first with more time

**Cut:** full-body art (the supplied portraits are busts, so figures float a
little); a real visual editor, where a creator can see a live preview of their work; per-mode contrast
validation; persistence/command parsing; and the fourth Letterbox layout

**First with more time:** the contrast check (a creator picking a background +
accent that fails WCAG should get a warning, since legibility is the one thing
the safety rail doesn't yet enforce), then full-body art with a ground line,
then the Letterbox mode since the model already has a slot for it; better system for the tension meter (or similar metric like happiness, flirting, damage, etc.)

## One I'm proud of, one I'm unsure about

**Proud:** I feel proud of the overall look and feel of the default view. A creator could quickly spin up their narrative and see it in action by supplying their json scenario. The transitions between characters, subtle animations on the actions and background, and the shifting of the focus all help to elevate the experience and make the player feel more invested in the story.

**Unsure:** This experience is locked heavily with the Appendix A scenario, but if we introduce larger parties of characters on either side, I'm not sure how this system would handle it. Perhaps it would require shifting the camera and having actors off stage, while the camera pans to the focused character. Or a UI element where you can see all actors in the current scene and their current expression, but the larger portrait is still shown when the focus is on that particular character.
