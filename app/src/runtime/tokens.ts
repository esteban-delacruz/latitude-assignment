/* Role -> design-system token resolution. This is the guard rail: creator
 * JSON only ever names a *role* ("amber", "narrative", "lg") and these
 * helpers turn it into a `var(--token)`. A config can therefore never
 * inject raw color, font, or CSS, so every mode stays on-brand. Anything
 * unrecognized falls back to a safe default rather than rendering raw. */

import type { Character, FontRole, Presentation, SizeRole } from "../types";

const ACCENTS: Record<string, true> = {
  amber: true, azure: true, violet: true, rose: true, sage: true, teal: true,
};

const FONTS: Record<FontRole, string> = {
  narrative: "var(--font-narrative)",
  display: "var(--font-display)",
  ui: "var(--font-ui)",
};

const SIZES: Record<SizeRole, string> = {
  sm: "var(--text-sm)",
  base: "var(--text-base)",
  md: "var(--text-md)",
  lg: "var(--text-lg)",
  xl: "var(--text-xl)",
  "2xl": "var(--text-2xl)",
  "3xl": "var(--text-3xl)",
};

export function accentVar(key?: string): string {
  return "var(--speaker-" + (key && ACCENTS[key] ? key : "amber") + ")";
}

/** Honors a presentation's `accentUsage: "mono"` — every speaker reads in
 * paper-white instead of their own hue (the stripped-back spotlight look). */
export function resolveAccent(character: Character | null | undefined, present: Presentation): string {
  if (present.accentUsage === "mono") return "var(--paper-50)";
  return accentVar(character ? character.accent : "amber");
}

export function fontVar(role?: string): string {
  return FONTS[role as FontRole] || FONTS.narrative;
}

export function sizeVar(key?: string): string {
  return SIZES[key as SizeRole] || SIZES.md;
}

export function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

/** True when the OS asks for reduced motion — used to disable typewriter. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
