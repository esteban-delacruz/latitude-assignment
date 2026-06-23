import React from "react";

export type ButtonVariant = "primary" | "action" | "ghost" | "quiet";
export type ButtonSize = "sm" | "md" | "lg";

/**
 * Vignette's primary control. Use `primary` (amber) to affirm, `action`
 * (ember) to advance/commit a scene beat, `ghost` for secondary, `quiet`
 * for low-emphasis text actions.
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual intent. @default "primary" */
  variant?: ButtonVariant;
  /** @default "md" */
  size?: ButtonSize;
  /** Icon node rendered before the label. */
  iconLeft?: React.ReactNode;
  /** Icon node rendered after the label. */
  iconRight?: React.ReactNode;
  /** Stretch to fill the container width. @default false */
  fullWidth?: boolean;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
