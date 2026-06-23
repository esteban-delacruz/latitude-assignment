import React from "react";

/**
 * TensionMeter — a horizontal gauge for scene state: tension, trust,
 * suspicion, an affinity track, etc. Auto-colors by value unless a
 * `tone` is forced. Reads high-stakes by default (rises toward danger).
 */
export function TensionMeter({
  value = 50,
  label = "Tension",
  tone = "auto",
  invert = false,
  showValue = true,
  style = {},
}) {
  const pct = Math.max(0, Math.min(100, value));
  const level = invert ? 100 - pct : pct;
  const color =
    tone === "auto"
      ? level < 34 ? "var(--success)" : level < 67 ? "var(--warning)" : "var(--danger)"
      : tone === "calm" ? "var(--success)"
      : tone === "warn" ? "var(--warning)"
      : tone === "danger" ? "var(--danger)"
      : "var(--accent)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%", ...style }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "var(--text-2xs)",
            fontWeight: "var(--weight-bold)",
            letterSpacing: "var(--tracking-widest)",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          {label}
        </span>
        {showValue && (
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: color, fontWeight: 600 }}>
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
