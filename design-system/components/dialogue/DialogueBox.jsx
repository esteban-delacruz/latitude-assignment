import React from "react";
import { NamePlate } from "./NamePlate.jsx";
import { Portrait } from "./Portrait.jsx";
import { CueChip } from "../cues/CueChip.jsx";

/**
 * DialogueBox — the hero surface. A translucent panel that floats over
 * scene art: speaker portrait, name plate, the spoken line, an optional
 * row of performance cues, and a pulsing advance indicator.
 */
export function DialogueBox({
  speaker,
  accent = "var(--speaker-amber)",
  title = null,
  portraitSrc = null,
  emotion = null,
  text,
  cues = [],
  align = "left",
  showContinue = true,
  showPortrait = true,
  onAdvance,
  style = {},
}) {
  const reverse = align === "right";

  return (
    <div
      onClick={onAdvance}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "var(--dialogue-max)",
        margin: "0 auto",
        display: "flex",
        flexDirection: reverse ? "row-reverse" : "row",
        gap: "var(--space-4)",
        alignItems: "flex-end",
        cursor: onAdvance ? "pointer" : "default",
        ...style,
      }}
    >
      {showPortrait && (
        <Portrait
          src={portraitSrc}
          name={speaker}
          accent={accent}
          emotion={emotion}
          active
          size={120}
          style={{ marginBottom: 4 }}
        />
      )}

      <div style={{ flex: 1, minWidth: 0, position: "relative" }}>
        {/* Name plate overlaps the top edge of the panel */}
        <div
          style={{
            display: "flex",
            justifyContent: reverse ? "flex-end" : "flex-start",
            marginBottom: -10,
            marginLeft: reverse ? 0 : "var(--space-3)",
            marginRight: reverse ? "var(--space-3)" : 0,
            position: "relative",
            zIndex: 2,
          }}
        >
          <NamePlate name={speaker} accent={accent} title={title} align={align} />
        </div>

        <div
          style={{
            background: "var(--surface-dialogue)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "var(--border-hair) solid var(--border-subtle)",
            borderTop: "var(--border-thin) solid " + "color-mix(in oklab, " + accent + " 35%, var(--border-subtle))",
            borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-panel)",
            padding: "var(--space-5) var(--space-5) var(--space-4)",
          }}
        >
          {cues.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-3)" }}>
              {cues.map((c, i) => (
                <CueChip
                  key={i}
                  label={typeof c === "string" ? c : c.label}
                  kind={typeof c === "string" ? "gesture" : c.kind}
                />
              ))}
            </div>
          )}

          <p
            style={{
              margin: 0,
              fontFamily: "var(--type-dialogue-family)",
              fontSize: "var(--type-dialogue-size)",
              lineHeight: "var(--type-dialogue-leading)",
              color: "var(--text-primary)",
              textWrap: "pretty",
            }}
          >
            {text}
          </p>

          {showContinue && (
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "var(--space-3)",
                marginBottom: -2,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: "6px solid transparent",
                  borderRight: "6px solid transparent",
                  borderTop: "7px solid " + accent,
                  filter: "drop-shadow(0 0 6px " + accent + ")",
                  animation: "vg-advance 1.3s var(--ease-soft) infinite",
                }}
              />
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes vg-advance{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(3px);opacity:1}}`}</style>
    </div>
  );
}
