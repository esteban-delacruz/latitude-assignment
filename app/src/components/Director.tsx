/* Director — a creator-preview control, NOT part of the scene itself.
 * It swaps the active presentation live over the same content, which is
 * the whole demo of the content/presentation seam. A creator ships one
 * presentation; this picker just lets them compare. */

import React from "react";
import type { Presentation } from "../types";

export function Director({
  presentations,
  activeId,
  onPick,
}: {
  presentations: Record<string, Presentation>;
  activeId: string;
  onPick: (id: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const active = presentations[activeId];
  const rootRef = React.useRef<HTMLDivElement>(null);

  // Dismiss the menu on Escape or a click outside it, the way a menu should.
  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          height: 36,
          padding: "0 14px",
          background: "var(--surface-overlay)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "var(--border-thin) solid var(--border-accent)",
          borderRadius: "var(--radius-pill)",
          color: "var(--text-secondary)",
          fontFamily: "var(--font-ui)",
          fontSize: "var(--text-xs)",
          fontWeight: 700,
          letterSpacing: "var(--tracking-wide)",
          cursor: "pointer",
          boxShadow: "var(--shadow-pop)",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", boxShadow: "var(--glow-amber)" }} />
        <span style={{ color: "var(--text-muted)" }}>DIRECTOR</span>
        <span style={{ color: "var(--accent)" }}>{active.name}</span>
        <span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform var(--dur-fast)" }}>▾</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Presentation"
          style={{
            width: 268,
            padding: 6,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            background: "var(--surface-overlay)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "var(--border-hair) solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-panel)",
          }}
        >
          <div
            style={{
              padding: "6px 8px 8px",
              fontFamily: "var(--font-ui)",
              fontSize: "var(--text-2xs)",
              letterSpacing: "var(--tracking-widest)",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              fontWeight: 700,
            }}
          >
            Presentation
          </div>
          {Object.values(presentations).map((p) => {
            const on = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                role="menuitemradio"
                aria-checked={on}
                onClick={() => {
                  onPick(p.id);
                  setOpen(false);
                }}
                style={{
                  textAlign: "left",
                  padding: "8px 10px",
                  borderRadius: "var(--radius-sm)",
                  cursor: "pointer",
                  background: on ? "var(--accent-soft)" : "transparent",
                  border: "var(--border-hair) solid " + (on ? "var(--border-accent)" : "transparent"),
                  color: "var(--text-primary)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-base)", fontWeight: 600, color: on ? "var(--accent)" : "var(--text-primary)" }}>
                  {p.name}
                </span>
                <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", lineHeight: 1.45, color: "var(--text-muted)" }}>
                  {p.blurb}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
