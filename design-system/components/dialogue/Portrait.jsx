import React from "react";

/**
 * Portrait — a framed character bust for the dialogue box or stage.
 * Renders `src` if given, otherwise a tinted placeholder with the
 * character's initial. Dims + desaturates when `active` is false so
 * the speaking character reads clearly. Optional `emotion` chip.
 */
export function Portrait({
  src = null,
  name = "",
  accent = "var(--speaker-amber)",
  emotion = null,
  active = true,
  size = 96,
  shape = "rounded",
  style = {},
}) {
  const radius =
    shape === "circle" ? "var(--radius-round)" :
    shape === "square" ? "var(--radius-sm)" :
    "var(--radius-md)";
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
        background:
          "radial-gradient(120% 120% at 50% 18%, color-mix(in oklab, " + accent + " 42%, var(--ink-800)) 0%, var(--ink-850) 72%)",
        ...style,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-display)",
            fontWeight: "var(--weight-bold)",
            fontSize: Math.round(size * 0.42),
            color: "color-mix(in oklab, " + accent + " 70%, var(--paper-50))",
            textShadow: "0 2px 12px rgba(0,0,0,0.5)",
          }}
        >
          {initial}
        </div>
      )}

      {emotion && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "10px 6px 4px",
            background: "linear-gradient(to top, rgba(8,5,3,0.92), transparent)",
            fontFamily: "var(--font-ui)",
            fontWeight: "var(--weight-semibold)",
            fontSize: "var(--text-2xs)",
            letterSpacing: "var(--tracking-wide)",
            textAlign: "center",
            color: "var(--paper-100)",
            textTransform: "lowercase",
          }}
        >
          {emotion}
        </div>
      )}
    </div>
  );
}
