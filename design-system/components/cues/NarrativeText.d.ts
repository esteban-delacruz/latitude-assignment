import React from "react";

/**
 * Scene description / stage direction, set apart from spoken dialogue
 * in italic narrative serif.
 */
export interface NarrativeTextProps {
  children: React.ReactNode;
  /**
   * Framing. "inline" flows with content, "block" centers between
   * rule marks (scene transitions), "aside" adds a left rule for
   * environmental beats. @default "inline"
   */
  variant?: "inline" | "block" | "aside";
  /** @default "left" */
  align?: "left" | "center";
  style?: React.CSSProperties;
}

export function NarrativeText(props: NarrativeTextProps): JSX.Element;
