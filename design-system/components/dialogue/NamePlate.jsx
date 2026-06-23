import React from "react";

/**
 * NamePlate — the speaker's name tag above a dialogue line.
 * Tinted by the character's `accent` (a speaker-* token). Optional
 * `title` renders a smaller role line beneath the name.
 */
export function NamePlate({
  name,
  accent = "var(--speaker-amber)",
  title = null,
  align = "left",
  style = {},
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
          fontWeight: "var(--weight-semibold)",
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
            fontWeight: "var(--weight-semibold)",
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
