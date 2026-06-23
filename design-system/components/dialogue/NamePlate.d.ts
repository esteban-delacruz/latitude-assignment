import React from "react";

/**
 * Speaker name tag shown above a dialogue line, tinted by the
 * character's accent color. Pair with DialogueBox.
 */
export interface NamePlateProps {
  /** Character's display name. */
  name: string;
  /** Speaker accent color — use a `--speaker-*` token. @default "var(--speaker-amber)" */
  accent?: string;
  /** Optional role/title line beneath the name (e.g. "Harbor Captain"). */
  title?: string;
  /** Side the plate sits on; flips the accent edge. @default "left" */
  align?: "left" | "right";
  style?: React.CSSProperties;
}

export function NamePlate(props: NamePlateProps): JSX.Element;
