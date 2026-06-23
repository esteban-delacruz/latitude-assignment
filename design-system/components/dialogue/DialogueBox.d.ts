import React from "react";

export interface DialogueCue {
  label: string;
  kind?: "gesture" | "mannerism" | "emotion" | "movement" | "lighting" | "sound" | "beat";
}

/**
 * The hero scene surface: a translucent dialogue panel floating over
 * scene art — portrait, name plate, spoken line, performance cues, and
 * a pulsing advance indicator. Click anywhere to advance.
 */
export interface DialogueBoxProps {
  /** Speaking character's name. */
  speaker: string;
  /** Speaker accent — a `--speaker-*` token. @default "var(--speaker-amber)" */
  accent?: string;
  /** Optional role/title under the name. */
  title?: string;
  /** Portrait image URL (falls back to a tinted initial). */
  portraitSrc?: string;
  /** Emotion/state label on the portrait. */
  emotion?: string;
  /** The spoken line. */
  text: React.ReactNode;
  /** Performance cues shown above the line. Strings default to "gesture". */
  cues?: (string | DialogueCue)[];
  /** Portrait side. @default "left" */
  align?: "left" | "right";
  /** Show the pulsing advance chevron. @default true */
  showContinue?: boolean;
  /** Render the portrait. @default true */
  showPortrait?: boolean;
  /** Advance handler (click to continue). */
  onAdvance?: () => void;
  style?: React.CSSProperties;
}

export function DialogueBox(props: DialogueBoxProps): JSX.Element;
