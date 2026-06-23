import React from "react";

/**
 * A horizontal gauge for scene state — tension, trust, suspicion,
 * affinity. Auto-colors green→amber→red as the value rises.
 */
export interface TensionMeterProps {
  /** 0–100. @default 50 */
  value?: number;
  /** Uppercase label. @default "Tension" */
  label?: string;
  /** Force a color; "auto" derives from value. @default "auto" */
  tone?: "auto" | "calm" | "warn" | "danger" | "accent";
  /** Flip the auto color mapping (e.g. for a "trust" track). @default false */
  invert?: boolean;
  /** Show the numeric value. @default true */
  showValue?: boolean;
  style?: React.CSSProperties;
}

export function TensionMeter(props: TensionMeterProps): JSX.Element;
