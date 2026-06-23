import React from "react";

const KIND_COLOR = {
  gesture:   "var(--speaker-amber)",
  mannerism: "var(--speaker-violet)",
  emotion:   "var(--speaker-rose)",
  movement:  "var(--speaker-azure)",
  lighting:  "var(--warning)",
  sound:     "var(--speaker-teal)",
  beat:      "var(--ink-400)",
};

/**
 * CueChip — a small labeled performance cue (gesture, mannerism,
 * emotion, movement, lighting, sound, beat). Color-coded by `kind`.
 * Set `interactive` to make it a button (e.g. to insert a cue).
 */
export function CueChip({
  label,
  kind = "gesture",
  icon = null,
  strong = false,
  interactive = false,
  onClick,
  style = {},
  ...rest
}) {
  const color = KIND_COLOR[kind] || KIND_COLOR.gesture;
  const [hover, setHover] = React.useState(false);

  return (
    <span
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? onClick : undefined}
      onMouseEnter={() => interactive && setHover(true)}
      onMouseLeave={() => interactive && setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 24,
        padding: "0 10px 0 8px",
        borderRadius: "var(--radius-pill)",
        fontFamily: "var(--font-ui)",
        fontSize: "var(--text-xs)",
        fontWeight: "var(--weight-semibold)",
        letterSpacing: "var(--tracking-wide)",
        lineHeight: 1,
        whiteSpace: "nowrap",
        cursor: interactive ? "pointer" : "default",
        userSelect: "none",
        color: strong ? "var(--ink-950)" : "color-mix(in oklab, " + color + " 82%, var(--paper-50))",
        background: strong
          ? color
          : (hover
              ? "color-mix(in oklab, " + color + " 26%, transparent)"
              : "color-mix(in oklab, " + color + " 15%, transparent)"),
        border: "var(--border-hair) solid color-mix(in oklab, " + color + " " + (strong ? "0%" : "42%") + ", transparent)",
        transition: "background var(--dur-fast) var(--ease-soft)",
        ...style,
      }}
      {...rest}
    >
      {icon ? (
        <span style={{ display: "inline-flex", width: 13, height: 13 }}>{icon}</span>
      ) : (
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
      )}
      {label}
    </span>
  );
}
