import React from "react";
import { Input } from "../core/Input.jsx";
import { Button } from "../core/Button.jsx";

/**
 * PlayerInputBar — the player's composer. A horizontal row of quick
 * action buttons sits above a mode toggle (Say / Do), a text field for
 * typed dialogue or slash-commands, and a Send button. The signature
 * player surface for Vignette scenes.
 */
export function PlayerInputBar({
  value = "",
  onChange,
  onSubmit,
  mode = "say",
  onModeChange,
  actions = [],
  speaker = "You",
  accent = "var(--speaker-amber)",
  placeholder,
  disabled = false,
  style = {},
}) {
  const isCmd = mode === "do";
  const ph = placeholder != null ? placeholder : isCmd ? "enter a command…" : "Say something as " + speaker + "…";

  const submit = () => {
    if (!disabled && value.trim() && onSubmit) onSubmit(value, mode);
  };
  const onKey = (e) => {
    if (e.key === "Enter") { e.preventDefault(); submit(); }
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "var(--dialogue-max)",
        margin: "0 auto",
        background: "var(--surface-overlay)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "var(--border-hair) solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-panel)",
        padding: "var(--space-3)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
        ...style,
      }}
    >
      {actions.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: "var(--space-2)",
            overflowX: "auto",
            paddingBottom: 2,
            scrollbarWidth: "thin",
          }}
        >
          {actions.map((a, i) => (
            <ActionButton key={a.id ?? i} action={a} disabled={disabled} />
          ))}
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
        <ModeToggle mode={mode} onModeChange={onModeChange} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Input
            value={value}
            onChange={onChange}
            onKeyDown={onKey}
            placeholder={ph}
            mono={isCmd}
            prefix={isCmd ? <span style={{ fontFamily: "var(--font-mono)", color: accent }}>/</span> : null}
            disabled={disabled}
          />
        </div>
        <Button variant="action" disabled={disabled || !value.trim()} onClick={submit}>
          {isCmd ? "Run" : "Speak"}
        </Button>
      </div>
    </div>
  );
}

function ActionButton({ action, disabled }) {
  const [hover, setHover] = React.useState(false);
  const risk = action.tone === "risk";
  const color = risk ? "var(--action)" : "var(--accent)";
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={action.onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        flex: "0 0 auto",
        height: 30,
        padding: "0 12px",
        borderRadius: "var(--radius-pill)",
        fontFamily: "var(--font-ui)",
        fontSize: "var(--text-xs)",
        fontWeight: "var(--weight-semibold)",
        letterSpacing: "var(--tracking-wide)",
        whiteSpace: "nowrap",
        cursor: disabled ? "not-allowed" : "pointer",
        color: hover ? "var(--ink-950)" : "color-mix(in oklab, " + color + " 85%, var(--paper-50))",
        background: hover ? color : "color-mix(in oklab, " + color + " 12%, transparent)",
        border: "var(--border-hair) solid color-mix(in oklab, " + color + " 40%, transparent)",
        transition: "background var(--dur-fast), color var(--dur-fast)",
      }}
    >
      {action.icon && <span style={{ display: "inline-flex", width: 13, height: 13 }}>{action.icon}</span>}
      {action.label}
    </button>
  );
}

function ModeToggle({ mode, onModeChange }) {
  const opts = [
    { id: "say", label: "Say" },
    { id: "do", label: "Do" },
  ];
  return (
    <div
      style={{
        display: "inline-flex",
        flex: "0 0 auto",
        padding: 3,
        gap: 2,
        background: "var(--surface-sunken)",
        borderRadius: "var(--radius-sm)",
        border: "var(--border-hair) solid var(--border-default)",
      }}
    >
      {opts.map((o) => {
        const on = mode === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => onModeChange && onModeChange(o.id)}
            style={{
              height: 32,
              padding: "0 12px",
              borderRadius: "var(--radius-xs)",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-ui)",
              fontSize: "var(--text-xs)",
              fontWeight: "var(--weight-bold)",
              letterSpacing: "var(--tracking-wide)",
              color: on ? "var(--ink-950)" : "var(--text-muted)",
              background: on ? "var(--accent)" : "transparent",
              transition: "background var(--dur-fast), color var(--dur-fast)",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
