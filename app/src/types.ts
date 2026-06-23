/* ============================================================
 * The creator-facing JSON model, as TypeScript.
 *
 * Two documents drive a scene and they are deliberately separate:
 *   - SceneContent      — WHAT happens (cast + ordered beats). A writer
 *                         edits only this and never touches the look.
 *   - Presentation      — HOW it is shown (layout, pacing, treatments).
 *                         Swapping this restyles the scene with no edit
 *                         to the content.
 * A third concern, THEME (palette/fonts/spacing), lives lower still in
 * the design-system tokens. Presentation references *roles* ("amber",
 * "narrative") that resolve to tokens — never raw hex or CSS — so a
 * creator can restyle but can never go off-brand or break legibility.
 * ============================================================ */

/* ---------- shared enums (closed: unknown values fall back safe) ---------- */

/** Per-character color coding. Maps to a `--speaker-*` token. */
export type AccentRole = "amber" | "azure" | "violet" | "rose" | "sage" | "teal";

/** Which cluster a character stands in. Drives left/right staging. */
export type Side = "party" | "foe";

/** The kind of performance cue, color-coded by the renderer. */
export type CueKind =
  | "gesture"
  | "mannerism"
  | "emotion"
  | "movement"
  | "lighting"
  | "sound"
  | "beat";

export type FontRole = "narrative" | "display" | "ui";
export type SizeRole = "sm" | "base" | "md" | "lg" | "xl" | "2xl" | "3xl";

/* ---------- content ---------- */

/** A performance note attached to a beat: `steps back`, `lantern dims`. */
export interface Cue {
  label: string;
  kind: CueKind;
  /** Hit harder — solid chip / emphasized inline. */
  strong?: boolean;
}

/** Maps named expressions to individual portrait images. */
export interface SpriteSet {
  /**
   * true  = transparent cutout art, rendered clean (the hero portraits).
   * false = framed art (a flat background) that gets edge-masked to melt in.
   */
  cutout?: boolean;
  /** expression key -> image path, relative to src/assets (e.g. "riven/riven-neutral.png"). */
  portraits: Record<string, string>;
}

export interface Character {
  name: string;
  title?: string;
  accent: AccentRole;
  /** Left ("party") or right ("foe") cluster on the stage. */
  side: Side;
  /** Present and reacting, but never gets a name plate of their own. */
  silent?: boolean;
  /** Optional art. Absent -> a tinted monogram placeholder is drawn. */
  sprite?: SpriteSet;
}

interface BeatBase {
  id: string;
  /** Hard-set named meters when the beat is entered, e.g. { tension: 88 }. */
  set?: Record<string, number>;
  /**
   * Update the *expression* of characters who are not the speaker as the
   * beat lands (e.g. the cultist smiles while the hero talks).
   * charId -> expression key.
   */
  cast?: Record<string, string>;
  /**
   * Attach a stage-direction to a present-but-silent character — this is
   * how the thugs "reach for their axes" without ever taking the line.
   * charId -> short cue label.
   */
  react?: Record<string, string>;
}

export interface NarrationBeat extends BeatBase {
  type: "narration";
  text: string;
  next: string | null;
}

export interface DialogueBeat extends BeatBase {
  type: "dialogue";
  speaker: string;
  /** expression key into that character's spritesheet. */
  portrait?: string;
  text: string;
  cues?: Cue[];
  next: string | null;
}

export interface ChoiceOption {
  id: string;
  label: string;
  /** A consequence / skill tag shown under the option. */
  hint?: string;
  tone?: "neutral" | "bold" | "risk";
  /** Nudge meters when picked, e.g. { tension: 18 }. */
  effects?: Record<string, number>;
  /** Beat id to jump to. */
  goto: string;
}

export interface ChoiceBeat extends BeatBase {
  type: "choice";
  /** The character making the call (usually the player). */
  speaker: string;
  prompt: string;
  options: ChoiceOption[];
}

export type Beat = NarrationBeat | DialogueBeat | ChoiceBeat;

export interface Meter {
  id: string;
  label: string;
  value: number;
  max: number;
}

export interface SceneContent {
  id: string;
  act: string;
  title: string;
  /** Which character the player embodies. */
  player: string;
  /** First beat id. */
  start: string;
  /** Optional background art shown when the presentation asks for it. */
  background?: string;
  /** Optional looping background video (in src/assets); falls back to `background`. */
  backgroundVideo?: string;
  meters?: Meter[];
  characters: Record<string, Character>;
  beats: Beat[];
}

/* ---------- presentation ---------- */

export type Layout = "stage" | "prose" | "spotlight";

export interface Presentation {
  id: string;
  name: string;
  blurb?: string;
  /** The big switch. */
  layout: Layout;
  /** "beat" = one at a time; "stream" = accumulating manuscript. */
  flow?: "beat" | "stream";
  background?: {
    style?: "scene" | "paper" | "void";
    vignette?: boolean;
    tint?: string;
  };
  sprites?: {
    show?: boolean;
    scale?: number;
    dimInactive?: boolean;
    soloSpeaker?: boolean;
    enter?: "fade-rise" | "fade" | "cut";
  };
  nameplate?: { show?: boolean; style?: "plate" | "inline" | "overline" };
  dialogue?: {
    font?: FontRole;
    size?: SizeRole;
    container?: "panel" | "card" | "bare";
    reveal?: "typewriter" | "fade" | "instant";
    revealSpeed?: number;
  };
  narration?: {
    treatment?: "block" | "inline" | "fullscreen";
    font?: FontRole;
    size?: SizeRole;
    reveal?: "typewriter" | "fade" | "instant" | "rise";
  };
  cues?: {
    display?: "chips" | "chips-strong" | "inline" | "hidden";
    position?: "above" | "below" | "after";
  };
  choices?: { style?: "list" | "prose" };
  meters?: { show?: boolean; placement?: "top" };
  chrome?: { show?: boolean; title?: boolean };
  accentUsage?: "full" | "mono";
  transition?: { type?: "fade" | "cut"; duration?: number };
  advance?: { trigger?: "click"; auto?: boolean; autoDelay?: number };
}
