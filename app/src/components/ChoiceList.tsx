/* ChoiceList — the branch point. A vertical stack of selectable responses,
 * number-keyed, each able to carry a consequence `hint` and a `tone`
 * (neutral / bold / risk) that tints the affordance. */

import React from "react";
import type { ChoiceOption } from "../types";

export function ChoiceList({
  choices = [],
  onSelect,
  label = "Response options",
}: {
  choices: ChoiceOption[];
  onSelect: (id: string, option: ChoiceOption) => void;
  label?: string;
}) {
  return (
    <div role="group" aria-label={label} style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", width: "100%" }}>
      {choices.map((c, i) => (
        <ChoiceItem key={c.id} index={i + 1} choice={c} onSelect={() => onSelect(c.id, c)} autoFocus={i === 0} />
      ))}
    </div>
  );
}

function ChoiceItem({ index, choice, onSelect, autoFocus }: { index: number; choice: ChoiceOption; onSelect: () => void; autoFocus?: boolean }) {
  const [hover, setHover] = React.useState(false);
  const ref = React.useRef<HTMLButtonElement>(null);
  // Move focus to the first option as the choice appears, so keyboard and
  // screen-reader users land on the decision without hunting for it.
  React.useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);
  const tone = choice.tone || "neutral";
  const accent = tone === "risk" ? "var(--action)" : tone === "bold" ? "var(--accent)" : "var(--border-accent)";
  const active = hover;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      aria-keyshortcuts={String(index)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        width: "100%",
        textAlign: "left",
        padding: "var(--space-3) var(--space-4)",
        background: active ? "color-mix(in oklab, " + accent + " 14%, var(--surface-card))" : "var(--surface-dialogue)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        border: "var(--border-thin) solid " + (active ? accent : "var(--border-subtle)"),
        borderRadius: "var(--radius-md)",
        cursor: "pointer",
        transform: active ? "translateX(4px)" : "none",
        boxShadow: active ? "var(--shadow-card)" : "var(--shadow-sm)",
        transition: "transform var(--dur-fast) var(--ease-out), background var(--dur-fast), border-color var(--dur-fast)",
        minHeight: "var(--tap-target)",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 24,
          height: 24,
          flex: "0 0 auto",
          borderRadius: "var(--radius-sm)",
          background: active ? accent : "var(--surface-raised)",
          color: active ? "var(--ink-950)" : "var(--text-muted)",
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-xs)",
          fontWeight: 700,
          transition: "background var(--dur-fast), color var(--dur-fast)",
        }}
      >
        {index}
      </span>

      <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
        <span
          style={{
            fontFamily: "var(--font-narrative)",
            fontSize: "var(--text-base)",
            lineHeight: "var(--leading-snug)",
            color: active ? "var(--text-primary)" : "var(--text-secondary)",
          }}
        >
          {choice.label}
        </span>
        {choice.hint && (
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "var(--text-2xs)",
              letterSpacing: "var(--tracking-wide)",
              textTransform: "uppercase",
              color: tone === "risk" ? "var(--action)" : "var(--text-muted)",
              fontWeight: 600,
            }}
          >
            {choice.hint}
          </span>
        )}
      </span>
    </button>
  );
}
