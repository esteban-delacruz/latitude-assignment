import React from "react";

/**
 * Button — Vignette's primary control.
 * Variants map to scene intent: `primary` (amber, affirm), `action`
 * (ember, commit/advance), `ghost` (quiet outline), `quiet` (text-only).
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  type = "button",
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: "0 var(--space-3)", height: 32, fontSize: "var(--text-xs)", gap: 6 },
    md: { padding: "0 var(--space-4)", height: 40, fontSize: "var(--text-sm)", gap: 8 },
    lg: { padding: "0 var(--space-5)", height: 48, fontSize: "var(--text-base)", gap: 10 },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: {
      background: "var(--accent)",
      color: "var(--text-on-accent)",
      border: "var(--border-hair) solid transparent",
      "--hover-bg": "var(--accent-strong)",
      "--press-shadow": "var(--glow-amber)",
    },
    action: {
      background: "var(--action)",
      color: "var(--paper-50)",
      border: "var(--border-hair) solid transparent",
      "--hover-bg": "var(--action-hover)",
      "--press-shadow": "var(--glow-ember)",
    },
    ghost: {
      background: "transparent",
      color: "var(--text-secondary)",
      border: "var(--border-thin) solid var(--border-default)",
      "--hover-bg": "var(--surface-raised)",
      "--press-shadow": "none",
    },
    quiet: {
      background: "transparent",
      color: "var(--text-muted)",
      border: "var(--border-hair) solid transparent",
      "--hover-bg": "var(--surface-card)",
      "--press-shadow": "none",
    },
  };
  const v = variants[variant] || variants.primary;

  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    height: s.height,
    padding: s.padding,
    width: fullWidth ? "100%" : "auto",
    minWidth: "var(--tap-target)",
    fontFamily: "var(--font-ui)",
    fontSize: s.fontSize,
    fontWeight: "var(--weight-semibold)",
    letterSpacing: "var(--tracking-wide)",
    lineHeight: 1,
    borderRadius: "var(--radius-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    userSelect: "none",
    whiteSpace: "nowrap",
    opacity: disabled ? 0.45 : 1,
    transform: press && !disabled ? "translateY(1px) scale(0.985)" : "none",
    boxShadow: press && !disabled ? v["--press-shadow"] : "var(--shadow-sm)",
    transition:
      "background var(--dur-fast) var(--ease-soft), transform var(--dur-instant) var(--ease-soft), box-shadow var(--dur-fast) var(--ease-soft), border-color var(--dur-fast)",
    background: hover && !disabled ? v["--hover-bg"] : v.background,
    color: v.color,
    border: v.border,
    ...style,
  };

  return (
    <button
      type={type}
      disabled={disabled}
      style={base}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      {...rest}
    >
      {iconLeft && <span style={{ display: "inline-flex", marginInlineStart: -2 }}>{iconLeft}</span>}
      {children}
      {iconRight && <span style={{ display: "inline-flex", marginInlineEnd: -2 }}>{iconRight}</span>}
    </button>
  );
}
