import React from "react";

export type CueKind =
  | "gesture"
  | "mannerism"
  | "emotion"
  | "movement"
  | "lighting"
  | "sound"
  | "beat";

/**
 * A small labeled performance cue (e.g. "smirks", "steps back"),
 * color-coded by `kind`. The signature narrative element of Vignette.
 */
export interface CueChipProps {
  /** Short cue text, lowercase (e.g. "steps back"). */
  label: string;
  /** Cue category — drives the color. @default "gesture" */
  kind?: CueKind;
  /** Optional leading icon (replaces the colored dot). */
  icon?: React.ReactNode;
  /** Filled/high-emphasis treatment. @default false */
  strong?: boolean;
  /** Render as a clickable button. @default false */
  interactive?: boolean;
  onClick?: React.MouseEventHandler;
  style?: React.CSSProperties;
}

export function CueChip(props: CueChipProps): JSX.Element;
