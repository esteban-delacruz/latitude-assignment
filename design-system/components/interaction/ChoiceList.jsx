import React from "react";

/**
 * ChoiceList — a vertical stack of selectable response options.
 * Each choice can carry a `hint` (consequence/skill tag) and a `tone`
 * ("neutral" | "bold" | "risk"). Options are number-keyed.
 */
export function ChoiceList({
  choices = [],
  onSelect,
  selectedId = null,
  style = {},
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", width: "100%", ...style }}>
      {choices.map((c, i) => (
        <ChoiceItem
          key={c.id ?? i}
          index={i + 1}
          choice={c}
          selected={selectedId != null && selectedId === c.id}
          onSelect={() => !c.locked && onSelect && onSelect(c.id ?? i, c)}
        />
      ))}
    </div>
  );
}

function ChoiceItem({ index, choice, selected, onSelect }) {
  const [hover, setHover] = React.useState(false);
  const tone = choice.tone || "neutral";
  const accent =
    tone === "risk" ? "var(--action)" :
    tone === "bold" ? "var(--accent)" :
    "var(--border-accent)";
  const locked = !!choice.locked;
  const active = (hover || selected) && !locked;

  return (
    <button
      type="button"
      disabled={locked}
      onClick={onSelect}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        width: "100%",
        textAlign: "left",
        padding: "var(--space-3) var(--space-4)",
        background: active
          ? "color-mix(in oklab, " + accent + " 14%, var(--surface-card))"
          : "var(--surface-dialogue)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        border: "var(--border-thin) solid " + (active ? accent : "var(--border-subtle)"),
        borderRadius: "var(--radius-md)",
        cursor: locked ? "not-allowed" : "pointer",
        opacity: locked ? 0.5 : 1,
        transform: active ? "translateX(4px)" : "none",
        boxShadow: active ? "var(--shadow-card)" : "var(--shadow-sm)",
        transition: "transform var(--dur-fast) var(--ease-out), background var(--dur-fast), border-color var(--dur-fast)",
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
          fontWeight: "var(--weight-bold)",
          transition: "background var(--dur-fast), color var(--dur-fast)",
        }}
      >
        {locked ? "·" : index}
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
              fontWeight: "var(--weight-semibold)",
            }}
          >
            {choice.hint}
          </span>
        )}
      </span>
    </button>
  );
}
