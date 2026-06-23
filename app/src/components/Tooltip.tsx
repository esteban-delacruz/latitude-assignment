/* Tooltip — a quiet, in-world label that appears on hover/focus. Styled to
 * the design system: translucent overlay surface, hair border, pop shadow,
 * UI sans label with an optional mono keycap for the keyboard shortcut.
 *
 * Centered on the button, then nudged with an explicit pixel offset so a
 * tooltip on an edge button (e.g. Restart, top-right) is never cut off. The
 * offset is measured in a layout effect (before paint) so there's no flicker. */

import React from "react";

export function Tooltip({
  label,
  keyHint,
  placement = "top",
  children,
}: {
  label: string;
  keyHint?: string;
  placement?: "top" | "bottom";
  children: React.ReactNode;
}) {
  const [show, setShow] = React.useState(false);
  const [left, setLeft] = React.useState<number | null>(null);
  const tipRef = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    if (!show) {
      setLeft(null);
      return;
    }
    const tip = tipRef.current;
    const span = tip?.parentElement;
    if (!tip || !span) return;
    const spanRect = span.getBoundingClientRect();
    const tipW = tip.offsetWidth;
    const margin = 8;
    // Centered under the button, relative to the wrapper span.
    let l = (spanRect.width - tipW) / 2;
    const screenLeft = spanRect.left + l;
    if (screenLeft < margin) l += margin - screenLeft;
    else if (screenLeft + tipW > window.innerWidth - margin) l -= screenLeft + tipW - (window.innerWidth - margin);
    setLeft(l);
  }, [show, label]);

  const vpos: React.CSSProperties = placement === "top" ? { bottom: "calc(100% + 8px)" } : { top: "calc(100% + 8px)" };

  return (
    <span
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocusCapture={() => setShow(true)}
      onBlurCapture={() => setShow(false)}
    >
      {children}
      {show && (
        <span
          ref={tipRef}
          role="tooltip"
          style={{
            position: "absolute",
            ...vpos,
            left: left == null ? "50%" : left + "px",
            transform: left == null ? "translateX(-50%)" : "none",
            visibility: left == null ? "hidden" : "visible",
            zIndex: 60,
            whiteSpace: "nowrap",
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: keyHint ? "5px 6px 5px 10px" : "5px 10px",
            background: "var(--surface-overlay)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "var(--border-hair) solid var(--border-subtle)",
            borderRadius: "var(--radius-sm)",
            boxShadow: "var(--shadow-pop)",
            pointerEvents: "none",
            animation: "vg-pop var(--dur-fast) var(--ease-out) both",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "var(--text-2xs)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-wide)",
              color: "var(--text-secondary)",
            }}
          >
            {label}
          </span>
          {keyHint && (
            <kbd
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-2xs)",
                fontWeight: 600,
                lineHeight: 1.4,
                color: "var(--text-primary)",
                background: "var(--surface-raised)",
                border: "var(--border-hair) solid var(--border-default)",
                borderRadius: "var(--radius-xs)",
                padding: "1px 6px",
              }}
            >
              {keyHint}
            </kbd>
          )}
        </span>
      )}
    </span>
  );
}
