import React from "react";

export type InputSize = "sm" | "md" | "lg";

/**
 * Single-line text field. Set `mono` for command entry (mono font).
 * The amber focus ring and warm sunken fill match scene chrome.
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  /** Mono font for command/system entry. @default false */
  mono?: boolean;
  /** Error styling (danger border). @default false */
  invalid?: boolean;
  /** Node rendered inside, before the field (icon or "/" glyph). */
  prefix?: React.ReactNode;
  /** @default "md" */
  size?: InputSize;
}

export function Input(props: InputProps): JSX.Element;
