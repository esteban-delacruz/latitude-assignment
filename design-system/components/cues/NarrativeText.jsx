import React from "react";

/**
 * NarrativeText — scene description / stage direction set apart from
 * spoken dialogue. Italic narrative serif. `variant` controls framing:
 * "inline" (default), "block" (centered with rule marks), or
 * "aside" (left rule, for environmental beats).
 */
export function NarrativeText({
  children,
  variant = "inline",
  align = "left",
  style = {},
}) {
  const baseText = {
    fontFamily: "var(--font-narrative)",
    fontStyle: "italic",
    fontSize: "var(--text-base)",
    lineHeight: "var(--leading-relaxed)",
    color: "var(--text-narrative)",
    textWrap: "pretty",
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

  return (
    <p style={{ margin: 0, textAlign: align, ...baseText, ...style }}>{children}</p>
  );
}
