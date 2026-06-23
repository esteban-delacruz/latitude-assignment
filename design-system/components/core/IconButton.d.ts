import React from "react";

export type IconButtonVariant = "ghost" | "solid" | "accent";
export type IconButtonSize = "sm" | "md" | "lg";

/**
 * Square icon-only control for dense scene chrome (history, settings,
 * auto-advance, undo). Always pass `label` for accessibility/tooltip.
 */
export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Icon node (e.g. an SVG). */
  children: React.ReactNode;
  /** Accessible label + tooltip. */
  label: string;
  /** @default "ghost" */
  variant?: IconButtonVariant;
  /** @default "md" */
  size?: IconButtonSize;
  /** Toggled/selected state (amber highlight). @default false */
  active?: boolean;
}

export function IconButton(props: IconButtonProps): JSX.Element;
