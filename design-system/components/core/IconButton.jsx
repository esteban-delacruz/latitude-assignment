import React from "react";

/**
 * IconButton — square, icon-only control for dense scene chrome
 * (history, settings, auto-advance, undo). Defaults to a quiet ghost.
 */
export function IconButton({
  children,
  label,
  variant = "ghost",
  size = "md",
  active = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = { sm: 32, md: 40, lg: 48 };
  const dim = sizes[size] || sizes.md;

  const variants = {
    ghost: {
      background: active ? "var(--surface-raised)" : "transparent",
      color: active ? "var(--accent)" : "var(--text-secondary)",
      border: "var(--border-thin) solid " + (active ? "var(--border-accent)" : "var(--border-default)"),
      hoverBg: "var(--surface-raised)",
    },
    solid: {
      background: "var(--surface-card)",
      color: "var(--text-secondary)",
      border: "var(--border-thin) solid var(--border-strong)",
      hoverBg: "var(--surface-raised)",
    },
    accent: {
      background: "var(--accent-soft)",
      color: "var(--accent)",
      border: "var(--border-thin) solid var(--border-accent)",
      hoverBg: "color-mix(in oklab, var(--amber-400) 26%, transparent)",
    },
  };
  const v = variants[variant] || variants.ghost;
  const [hover, setHover] = React.useState(false);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: dim,
        height: dim,
        flex: "0 0 auto",
        borderRadius: "var(--radius-sm)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        background: hover && !disabled ? v.hoverBg : v.background,
        color: v.color,
        border: v.border,
        transition: "background var(--dur-fast) var(--ease-soft), color var(--dur-fast), border-color var(--dur-fast)",
        ...style,
      }}
      {...rest}
    >
      <span style={{ display: "inline-flex", width: Math.round(dim * 0.5), height: Math.round(dim * 0.5), alignItems: "center", justifyContent: "center" }}>
        {children}
      </span>
    </button>
  );
}
