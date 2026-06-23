import React from "react";

/**
 * Framed character bust for the dialogue box or stage. Dims and
 * desaturates when `active` is false so the speaker reads clearly.
 */
export interface PortraitProps {
  /** Image URL. Falls back to a tinted initial placeholder when omitted. */
  src?: string;
  /** Character name (drives the placeholder initial + alt text). */
  name?: string;
  /** Accent color — a `--speaker-*` token. @default "var(--speaker-amber)" */
  accent?: string;
  /** Small emotion/state label across the bottom (e.g. "guarded"). */
  emotion?: string;
  /** Whether this character is currently speaking/focused. @default true */
  active?: boolean;
  /** Pixel size (square). @default 96 */
  size?: number;
  /** @default "rounded" */
  shape?: "rounded" | "circle" | "square";
  style?: React.CSSProperties;
}

export function Portrait(props: PortraitProps): JSX.Element;
