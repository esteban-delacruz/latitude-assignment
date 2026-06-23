import React from "react";

/**
 * Input — single-line text field. Set `mono` for command entry
 * (mono font + a leading "/" affordance). Used standalone and inside
 * PlayerInputBar.
 */
export function Input({
  value,
  onChange,
  placeholder = "",
  mono = false,
  invalid = false,
  disabled = false,
  prefix = null,
  size = "md",
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const sizes = {
    sm: { height: 36, fontSize: "var(--text-sm)", padding: "0 var(--space-3)" },
    md: { height: 44, fontSize: "var(--text-base)", padding: "0 var(--space-4)" },
    lg: { height: 52, fontSize: "var(--text-md)", padding: "0 var(--space-5)" },
  };
  const s = sizes[size] || sizes.md;

  const borderColor = invalid
    ? "var(--danger)"
    : focus
    ? "var(--border-accent)"
    : "var(--border-default)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-2)",
        height: s.height,
        padding: s.padding,
        background: "var(--surface-sunken)",
        border: "var(--border-thin) solid " + borderColor,
        borderRadius: "var(--radius-sm)",
        boxShadow: focus ? "0 0 0 3px var(--focus-ring)" : "var(--shadow-inset)",
        transition: "border-color var(--dur-fast), box-shadow var(--dur-fast)",
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      {prefix && (
        <span style={{ display: "inline-flex", color: "var(--text-muted)", flex: "0 0 auto" }}>{prefix}</span>
      )}
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          flex: 1,
          minWidth: 0,
          height: "100%",
          background: "transparent",
          border: "none",
          outline: "none",
          color: "var(--text-primary)",
          fontFamily: mono ? "var(--font-mono)" : "var(--font-ui)",
          fontSize: s.fontSize,
          letterSpacing: mono ? "0" : "var(--tracking-normal)",
        }}
        {...rest}
      />
    </div>
  );
}
