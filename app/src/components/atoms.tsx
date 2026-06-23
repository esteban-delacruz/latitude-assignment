/* Vignette primitives, ported from /design-system/components to typed TSX.
 * Each is a thin wrapper over the design tokens — no logic, just the
 * house style. Kept in one file because they're small and always travel
 * together. */

import React from "react";
import type { CueKind } from "../types";

/* ---------------- CueChip ---------------- */

const CUE_COLOR: Record<CueKind, string> = {
  gesture: "var(--speaker-amber)",
  mannerism: "var(--speaker-violet)",
  emotion: "var(--speaker-rose)",
  movement: "var(--speaker-azure)",
  lighting: "var(--warning)",
  sound: "var(--speaker-teal)",
  beat: "var(--ink-400)",
};

export function CueChip({
  label,
  kind = "gesture",
  strong = false,
  style = {},
}: {
  label: string;
  kind?: CueKind;
  strong?: boolean;
  style?: React.CSSProperties;
}) {
  const color = CUE_COLOR[kind] || CUE_COLOR.gesture;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 24,
        padding: "0 10px 0 8px",
        borderRadius: "var(--radius-pill)",
        fontFamily: "var(--font-ui)",
        fontSize: "var(--text-xs)",
        fontWeight: 600,
        letterSpacing: "var(--tracking-wide)",
        lineHeight: 1,
        whiteSpace: "nowrap",
        userSelect: "none",
        color: strong ? "var(--ink-950)" : "color-mix(in oklab, " + color + " 82%, var(--paper-50))",
        background: strong ? color : "color-mix(in oklab, " + color + " 15%, transparent)",
        border: "var(--border-hair) solid color-mix(in oklab, " + color + " " + (strong ? "0%" : "42%") + ", transparent)",
        ...style,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "var(--radius-round)",
          background: strong ? "var(--ink-950)" : color,
          boxShadow: strong ? "none" : "0 0 6px " + color,
          flex: "0 0 auto",
        }}
      />
      {label}
    </span>
  );
}

/* ---------------- NamePlate ---------------- */

export function NamePlate({
  name,
  accent = "var(--speaker-amber)",
  title = null,
  align = "left",
  style = {},
}: {
  name: string;
  accent?: string;
  title?: string | null;
  align?: "left" | "right";
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: align === "right" ? "flex-end" : "flex-start",
        gap: 1,
        padding: "var(--space-2) var(--space-4)",
        background: "color-mix(in oklab, " + accent + " 14%, var(--surface-card))",
        borderLeft: align === "right" ? "none" : "var(--border-thick) solid " + accent,
        borderRight: align === "right" ? "var(--border-thick) solid " + accent : "none",
        borderRadius: "var(--radius-sm)",
        boxShadow: "var(--shadow-card)",
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "var(--text-xl)",
          letterSpacing: "var(--tracking-wide)",
          lineHeight: 1.05,
          color: accent,
          textShadow: "0 1px 8px color-mix(in oklab, " + accent + " 30%, transparent)",
        }}
      >
        {name}
      </span>
      {title && (
        <span
          style={{
            fontFamily: "var(--font-ui)",
            fontWeight: 600,
            fontSize: "var(--text-2xs)",
            letterSpacing: "var(--tracking-widest)",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          {title}
        </span>
      )}
    </div>
  );
}

/* ---------------- Portrait (inline avatar) ---------------- */

export function Portrait({
  cellBg = null,
  name = "",
  accent = "var(--speaker-amber)",
  active = true,
  size = 96,
  shape = "rounded",
  style = {},
}: {
  cellBg?: React.CSSProperties | null;
  name?: string;
  accent?: string;
  active?: boolean;
  size?: number;
  shape?: "rounded" | "circle" | "square";
  style?: React.CSSProperties;
}) {
  const radius =
    shape === "circle" ? "var(--radius-round)" : shape === "square" ? "var(--radius-sm)" : "var(--radius-md)";
  const initial = (name || "?").trim().charAt(0).toUpperCase();
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        flex: "0 0 auto",
        borderRadius: radius,
        overflow: "hidden",
        border: "var(--border-thin) solid " + (active ? "var(--border-accent)" : "var(--border-default)"),
        boxShadow: active
          ? "0 0 0 1px color-mix(in oklab, " + accent + " 40%, transparent), 0 0 24px color-mix(in oklab, " + accent + " 22%, transparent)"
          : "var(--shadow-sm)",
        filter: active ? "none" : "saturate(0.55) brightness(0.7)",
        opacity: active ? 1 : 0.8,
        transition: "filter var(--dur-base) var(--ease-soft), opacity var(--dur-base), box-shadow var(--dur-base), border-color var(--dur-base)",
        background: "radial-gradient(120% 120% at 50% 18%, color-mix(in oklab, " + accent + " 42%, var(--ink-800)) 0%, var(--ink-850) 72%)",
        ...style,
      }}
    >
      {cellBg ? (
        <div style={{ position: "absolute", inset: 0, ...cellBg }} />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: Math.round(size * 0.42),
            color: "color-mix(in oklab, " + accent + " 70%, var(--paper-50))",
            textShadow: "0 2px 12px rgba(0,0,0,0.5)",
          }}
        >
          {initial}
        </div>
      )}
    </div>
  );
}

/* ---------------- NarrativeText ---------------- */

export function NarrativeText({
  children,
  variant = "inline",
  align = "left",
  style = {},
}: {
  children: React.ReactNode;
  variant?: "inline" | "block" | "aside";
  align?: "left" | "center";
  style?: React.CSSProperties;
}) {
  const baseText: React.CSSProperties = {
    fontFamily: "var(--font-narrative)",
    fontStyle: "italic",
    fontSize: "var(--text-base)",
    lineHeight: "var(--leading-relaxed)",
    color: "var(--text-narrative)",
    textWrap: "pretty" as React.CSSProperties["textWrap"],
  };

  if (variant === "block") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-3)", textAlign: "center", ...style }}>
        <span style={{ width: 38, height: 1, background: "var(--border-accent)" }} />
        <p style={{ margin: 0, maxWidth: "52ch", ...baseText }}>{children}</p>
        <span style={{ width: 38, height: 1, background: "var(--border-accent)" }} />
      </div>
    );
  }

  if (variant === "aside") {
    return (
      <p
        style={{
          margin: 0,
          paddingLeft: "var(--space-4)",
          borderLeft: "var(--border-thick) solid var(--border-accent)",
          color: "var(--text-muted)",
          ...baseText,
          fontSize: "var(--text-sm)",
          ...style,
        }}
      >
        {children}
      </p>
    );
  }

  return <p style={{ margin: 0, textAlign: align, ...baseText, ...style }}>{children}</p>;
}

/* ---------------- TensionMeter ---------------- */

export function TensionMeter({
  value = 50,
  label = "Tension",
  showValue = true,
  style = {},
}: {
  value?: number;
  label?: string;
  showValue?: boolean;
  style?: React.CSSProperties;
}) {
  const pct = Math.max(0, Math.min(100, value));
  const color = pct < 34 ? "var(--success)" : pct < 67 ? "var(--warning)" : "var(--danger)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%", ...style }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "var(--text-2xs)",
            fontWeight: 700,
            letterSpacing: "var(--tracking-widest)",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          {label}
        </span>
        {showValue && (
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color, fontWeight: 600 }}>
            {Math.round(pct)}
          </span>
        )}
      </div>
      <div
        style={{
          position: "relative",
          height: 8,
          borderRadius: "var(--radius-pill)",
          background: "var(--surface-sunken)",
          border: "var(--border-hair) solid var(--border-default)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: pct + "%",
            borderRadius: "var(--radius-pill)",
            background: "linear-gradient(90deg, color-mix(in oklab, " + color + " 55%, transparent), " + color + ")",
            boxShadow: "0 0 12px color-mix(in oklab, " + color + " 60%, transparent)",
            transition: "width var(--dur-slow) var(--ease-out), background var(--dur-base)",
          }}
        />
      </div>
    </div>
  );
}

/* ---------------- IconButton ---------------- */

export function IconButton({
  children,
  label,
  variant = "ghost",
  active = false,
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  variant?: "ghost" | "accent" | "bare";
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const bare = variant === "bare";
  const v = active
    ? {
        background: bare ? "transparent" : "var(--accent-soft)",
        color: "var(--accent)",
        border: bare ? "none" : "var(--border-thin) solid var(--border-accent)",
      }
    : variant === "accent"
      ? {
          background: "var(--accent-soft)",
          color: "var(--accent)",
          border: "var(--border-thin) solid var(--border-accent)",
        }
      : bare
        ? {
            background: "transparent",
            color: "var(--text-secondary)",
            border: "none",
          }
        : {
            background: "transparent",
            color: "var(--text-secondary)",
            border: "var(--border-thin) solid var(--border-default)",
          };
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        flex: "0 0 auto",
        borderRadius: "var(--radius-sm)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        transition: "background var(--dur-fast) var(--ease-soft), color var(--dur-fast), border-color var(--dur-fast)",
        ...v,
      }}
    >
      <span style={{ display: "inline-flex", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}>
        {children}
      </span>
    </button>
  );
}
