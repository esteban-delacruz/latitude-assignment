/* DialogueBox — the hero surface for stage layout. A translucent, blurred
 * panel that floats over the scene art: name plate overlapping the top
 * edge, an optional row of performance cues, the spoken line, and a gently
 * pulsing advance chevron. The portrait is carried by the on-stage sprite,
 * so this panel is text-first. */

import React from "react";
import { NamePlate, CueChip } from "./atoms";
import type { Cue } from "../types";

export function DialogueBox({
  speaker,
  accent = "var(--speaker-amber)",
  title = null,
  text,
  cues = [],
  align = "left",
  size = "var(--type-dialogue-size)",
  showContinue = true,
  onAdvance,
}: {
  speaker: string;
  accent?: string;
  title?: string | null;
  text: React.ReactNode;
  cues?: Cue[];
  align?: "left" | "right";
  size?: string;
  showContinue?: boolean;
  onAdvance?: () => void;
}) {
  const reverse = align === "right";
  return (
    <div
      onClick={onAdvance}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "min(1240px, 94vw)",
        margin: "0 auto",
        cursor: onAdvance ? "pointer" : "default",
      }}
    >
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
          borderTop: "var(--border-thin) solid color-mix(in oklab, " + accent + " 35%, var(--border-subtle))",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-panel)",
          padding: "var(--space-5) var(--space-5) var(--space-4)",
        }}
      >
        {cues.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-3)" }}>
            {cues.map((c, i) => (
              <CueChip key={i} label={c.label} kind={c.kind} strong={c.strong} />
            ))}
          </div>
        )}

        <p
          style={{
            margin: 0,
            fontFamily: "var(--type-dialogue-family)",
            fontSize: size,
            lineHeight: "var(--type-dialogue-leading)",
            color: "var(--text-primary)",
            textWrap: "pretty" as React.CSSProperties["textWrap"],
            // Reserve two lines so a one-word line ("Obviously.") doesn't
            // collapse the panel and make it jump on the next, longer beat.
            minHeight: "2lh",
          }}
        >
          {text}
        </p>

        {showContinue && (
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "var(--space-3)", marginBottom: -2 }}>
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
  );
}
