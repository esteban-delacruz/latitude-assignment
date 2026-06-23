import React from "react";

export interface PlayerAction {
  id?: string | number;
  label: string;
  icon?: React.ReactNode;
  /** "risk" tints the chip ember. */
  tone?: "default" | "risk";
  onClick?: () => void;
}

/**
 * The player's composer: a row of quick action buttons above a
 * Say/Do mode toggle, a text field for typed dialogue or slash-commands,
 * and a Send button. Enter submits.
 */
export interface PlayerInputBarProps {
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /** (text, mode) => void — fired on Enter or Send. */
  onSubmit?: (text: string, mode: "say" | "do") => void;
  /** @default "say" */
  mode?: "say" | "do";
  onModeChange?: (mode: "say" | "do") => void;
  /** Quick action buttons shown in the top row. */
  actions?: PlayerAction[];
  /** Player character name (used in the default placeholder). @default "You" */
  speaker?: string;
  /** Accent for the command "/" + action chips. @default "var(--speaker-amber)" */
  accent?: string;
  placeholder?: string;
  disabled?: boolean;
  style?: React.CSSProperties;
}

export function PlayerInputBar(props: PlayerInputBarProps): JSX.Element;
