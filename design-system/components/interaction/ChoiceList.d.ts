import React from "react";

export interface Choice {
  /** Stable id passed back to onSelect. */
  id?: string | number;
  /** The option text. */
  label: React.ReactNode;
  /** Small uppercase consequence/skill tag (e.g. "EMPATHY · risky"). */
  hint?: string;
  /** Emphasis. @default "neutral" */
  tone?: "neutral" | "bold" | "risk";
  /** Disabled/unavailable. */
  locked?: boolean;
}

/**
 * A vertical stack of number-keyed response options with consequence
 * hints. Use when the scene presents discrete choices rather than typed
 * input.
 */
export interface ChoiceListProps {
  choices: Choice[];
  /** (id, choice) => void */
  onSelect?: (id: string | number, choice: Choice) => void;
  /** Currently selected choice id. */
  selectedId?: string | number | null;
  style?: React.CSSProperties;
}

export function ChoiceList(props: ChoiceListProps): JSX.Element;
