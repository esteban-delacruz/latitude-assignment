/* @ds-bundle: {"format":3,"namespace":"VignetteDesignSystem_e4f6d8","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"CueChip","sourcePath":"components/cues/CueChip.jsx"},{"name":"NarrativeText","sourcePath":"components/cues/NarrativeText.jsx"},{"name":"DialogueBox","sourcePath":"components/dialogue/DialogueBox.jsx"},{"name":"NamePlate","sourcePath":"components/dialogue/NamePlate.jsx"},{"name":"Portrait","sourcePath":"components/dialogue/Portrait.jsx"},{"name":"ChoiceList","sourcePath":"components/interaction/ChoiceList.jsx"},{"name":"PlayerInputBar","sourcePath":"components/interaction/PlayerInputBar.jsx"},{"name":"TensionMeter","sourcePath":"components/interaction/TensionMeter.jsx"}],"sourceHashes":{"components/core/Button.jsx":"a5b7b85e58fa","components/core/IconButton.jsx":"f4a33c28f3b6","components/core/Input.jsx":"62c7aafed828","components/cues/CueChip.jsx":"a135109c57f2","components/cues/NarrativeText.jsx":"360814d7766e","components/dialogue/DialogueBox.jsx":"bbcad23b48cf","components/dialogue/NamePlate.jsx":"b48c51e6723b","components/dialogue/Portrait.jsx":"43db6d6c9032","components/interaction/ChoiceList.jsx":"f487af2e9d74","components/interaction/PlayerInputBar.jsx":"a04267027741","components/interaction/TensionMeter.jsx":"598b29afecce","ui_kits/scene/player/SceneFrame.jsx":"9cc41fba3428","ui_kits/scene/player/ScenePlayer.jsx":"1e96ccdbf17b","ui_kits/scene/player/runtime.jsx":"11d274f8dd34"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.VignetteDesignSystem_e4f6d8 = window.VignetteDesignSystem_e4f6d8 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — Vignette's primary control.
 * Variants map to scene intent: `primary` (amber, affirm), `action`
 * (ember, commit/advance), `ghost` (quiet outline), `quiet` (text-only).
 */
function Button({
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
    sm: {
      padding: "0 var(--space-3)",
      height: 32,
      fontSize: "var(--text-xs)",
      gap: 6
    },
    md: {
      padding: "0 var(--space-4)",
      height: 40,
      fontSize: "var(--text-sm)",
      gap: 8
    },
    lg: {
      padding: "0 var(--space-5)",
      height: 48,
      fontSize: "var(--text-base)",
      gap: 10
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: "var(--accent)",
      color: "var(--text-on-accent)",
      border: "var(--border-hair) solid transparent",
      "--hover-bg": "var(--accent-strong)",
      "--press-shadow": "var(--glow-amber)"
    },
    action: {
      background: "var(--action)",
      color: "var(--paper-50)",
      border: "var(--border-hair) solid transparent",
      "--hover-bg": "var(--action-hover)",
      "--press-shadow": "var(--glow-ember)"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-secondary)",
      border: "var(--border-thin) solid var(--border-default)",
      "--hover-bg": "var(--surface-raised)",
      "--press-shadow": "none"
    },
    quiet: {
      background: "transparent",
      color: "var(--text-muted)",
      border: "var(--border-hair) solid transparent",
      "--hover-bg": "var(--surface-card)",
      "--press-shadow": "none"
    }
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
    transition: "background var(--dur-fast) var(--ease-soft), transform var(--dur-instant) var(--ease-soft), box-shadow var(--dur-fast) var(--ease-soft), border-color var(--dur-fast)",
    background: hover && !disabled ? v["--hover-bg"] : v.background,
    color: v.color,
    border: v.border,
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    style: base,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest), iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      marginInlineStart: -2
    }
  }, iconLeft), children, iconRight && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      marginInlineEnd: -2
    }
  }, iconRight));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — square, icon-only control for dense scene chrome
 * (history, settings, auto-advance, undo). Defaults to a quiet ghost.
 */
function IconButton({
  children,
  label,
  variant = "ghost",
  size = "md",
  active = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const dim = sizes[size] || sizes.md;
  const variants = {
    ghost: {
      background: active ? "var(--surface-raised)" : "transparent",
      color: active ? "var(--accent)" : "var(--text-secondary)",
      border: "var(--border-thin) solid " + (active ? "var(--border-accent)" : "var(--border-default)"),
      hoverBg: "var(--surface-raised)"
    },
    solid: {
      background: "var(--surface-card)",
      color: "var(--text-secondary)",
      border: "var(--border-thin) solid var(--border-strong)",
      hoverBg: "var(--surface-raised)"
    },
    accent: {
      background: "var(--accent-soft)",
      color: "var(--accent)",
      border: "var(--border-thin) solid var(--border-accent)",
      hoverBg: "color-mix(in oklab, var(--amber-400) 26%, transparent)"
    }
  };
  const v = variants[variant] || variants.ghost;
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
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
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: Math.round(dim * 0.5),
      height: Math.round(dim * 0.5),
      alignItems: "center",
      justifyContent: "center"
    }
  }, children));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — single-line text field. Set `mono` for command entry
 * (mono font + a leading "/" affordance). Used standalone and inside
 * PlayerInputBar.
 */
function Input({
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
    sm: {
      height: 36,
      fontSize: "var(--text-sm)",
      padding: "0 var(--space-3)"
    },
    md: {
      height: 44,
      fontSize: "var(--text-base)",
      padding: "0 var(--space-4)"
    },
    lg: {
      height: 52,
      fontSize: "var(--text-md)",
      padding: "0 var(--space-5)"
    }
  };
  const s = sizes[size] || sizes.md;
  const borderColor = invalid ? "var(--danger)" : focus ? "var(--border-accent)" : "var(--border-default)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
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
      ...style
    }
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      color: "var(--text-muted)",
      flex: "0 0 auto"
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      height: "100%",
      background: "transparent",
      border: "none",
      outline: "none",
      color: "var(--text-primary)",
      fontFamily: mono ? "var(--font-mono)" : "var(--font-ui)",
      fontSize: s.fontSize,
      letterSpacing: mono ? "0" : "var(--tracking-normal)"
    }
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/cues/CueChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const KIND_COLOR = {
  gesture: "var(--speaker-amber)",
  mannerism: "var(--speaker-violet)",
  emotion: "var(--speaker-rose)",
  movement: "var(--speaker-azure)",
  lighting: "var(--warning)",
  sound: "var(--speaker-teal)",
  beat: "var(--ink-400)"
};

/**
 * CueChip — a small labeled performance cue (gesture, mannerism,
 * emotion, movement, lighting, sound, beat). Color-coded by `kind`.
 * Set `interactive` to make it a button (e.g. to insert a cue).
 */
function CueChip({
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
  return /*#__PURE__*/React.createElement("span", _extends({
    role: interactive ? "button" : undefined,
    tabIndex: interactive ? 0 : undefined,
    onClick: interactive ? onClick : undefined,
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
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
      background: strong ? color : hover ? "color-mix(in oklab, " + color + " 26%, transparent)" : "color-mix(in oklab, " + color + " 15%, transparent)",
      border: "var(--border-hair) solid color-mix(in oklab, " + color + " " + (strong ? "0%" : "42%") + ", transparent)",
      transition: "background var(--dur-fast) var(--ease-soft)",
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 13,
      height: 13
    }
  }, icon) : /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "var(--radius-round)",
      background: strong ? "var(--ink-950)" : color,
      boxShadow: strong ? "none" : "0 0 6px " + color,
      flex: "0 0 auto"
    }
  }), label);
}
Object.assign(__ds_scope, { CueChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cues/CueChip.jsx", error: String((e && e.message) || e) }); }

// components/cues/NarrativeText.jsx
try { (() => {
/**
 * NarrativeText — scene description / stage direction set apart from
 * spoken dialogue. Italic narrative serif. `variant` controls framing:
 * "inline" (default), "block" (centered with rule marks), or
 * "aside" (left rule, for environmental beats).
 */
function NarrativeText({
  children,
  variant = "inline",
  align = "left",
  style = {}
}) {
  const baseText = {
    fontFamily: "var(--font-narrative)",
    fontStyle: "italic",
    fontSize: "var(--text-base)",
    lineHeight: "var(--leading-relaxed)",
    color: "var(--text-narrative)",
    textWrap: "pretty"
  };
  if (variant === "block") {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-3)",
        textAlign: "center",
        ...style
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 38,
        height: 1,
        background: "var(--border-accent)"
      }
    }), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        maxWidth: "52ch",
        ...baseText
      }
    }, children), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 38,
        height: 1,
        background: "var(--border-accent)"
      }
    }));
  }
  if (variant === "aside") {
    return /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        paddingLeft: "var(--space-4)",
        borderLeft: "var(--border-thick) solid var(--border-accent)",
        color: "var(--text-muted)",
        ...baseText,
        fontSize: "var(--text-sm)",
        ...style
      }
    }, children);
  }
  return /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      textAlign: align,
      ...baseText,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { NarrativeText });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cues/NarrativeText.jsx", error: String((e && e.message) || e) }); }

// components/dialogue/NamePlate.jsx
try { (() => {
/**
 * NamePlate — the speaker's name tag above a dialogue line.
 * Tinted by the character's `accent` (a speaker-* token). Optional
 * `title` renders a smaller role line beneath the name.
 */
function NamePlate({
  name,
  accent = "var(--speaker-amber)",
  title = null,
  align = "left",
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: align === "right" ? "flex-end" : "flex-start",
      gap: 1,
      padding: "var(--space-2) var(--space-4)",
      background: "color-mix(in oklab, " + accent + " 14%, var(--surface-card))",
      borderLeft: align === "right" ? "none" : "var(--border-thick) solid " + accent,
      borderRight: align === "right" ? "var(--border-thick) solid " + accent : "none",
      borderRadius: "var(--radius-sm)",
      boxShadow: "var(--shadow-card)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-xl)",
      letterSpacing: "var(--tracking-wide)",
      lineHeight: 1.05,
      color: accent,
      textShadow: "0 1px 8px color-mix(in oklab, " + accent + " 30%, transparent)"
    }
  }, name), title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, title));
}
Object.assign(__ds_scope, { NamePlate });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dialogue/NamePlate.jsx", error: String((e && e.message) || e) }); }

// components/dialogue/Portrait.jsx
try { (() => {
/**
 * Portrait — a framed character bust for the dialogue box or stage.
 * Renders `src` if given, otherwise a tinted placeholder with the
 * character's initial. Dims + desaturates when `active` is false so
 * the speaking character reads clearly. Optional `emotion` chip.
 */
function Portrait({
  src = null,
  name = "",
  accent = "var(--speaker-amber)",
  emotion = null,
  active = true,
  size = 96,
  shape = "rounded",
  style = {}
}) {
  const radius = shape === "circle" ? "var(--radius-round)" : shape === "square" ? "var(--radius-sm)" : "var(--radius-md)";
  const initial = (name || "?").trim().charAt(0).toUpperCase();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: size,
      height: size,
      flex: "0 0 auto",
      borderRadius: radius,
      overflow: "hidden",
      border: "var(--border-thin) solid " + (active ? "var(--border-accent)" : "var(--border-default)"),
      boxShadow: active ? "0 0 0 1px color-mix(in oklab, " + accent + " 40%, transparent), 0 0 24px color-mix(in oklab, " + accent + " 22%, transparent)" : "var(--shadow-sm)",
      filter: active ? "none" : "saturate(0.55) brightness(0.7)",
      opacity: active ? 1 : 0.8,
      transition: "filter var(--dur-base) var(--ease-soft), opacity var(--dur-base), box-shadow var(--dur-base), border-color var(--dur-base)",
      background: "radial-gradient(120% 120% at 50% 18%, color-mix(in oklab, " + accent + " 42%, var(--ink-800)) 0%, var(--ink-850) 72%)",
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--weight-bold)",
      fontSize: Math.round(size * 0.42),
      color: "color-mix(in oklab, " + accent + " 70%, var(--paper-50))",
      textShadow: "0 2px 12px rgba(0,0,0,0.5)"
    }
  }, initial), emotion && /*#__PURE__*/React.createElement("div", {
    style: {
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
      textTransform: "lowercase"
    }
  }, emotion));
}
Object.assign(__ds_scope, { Portrait });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dialogue/Portrait.jsx", error: String((e && e.message) || e) }); }

// components/dialogue/DialogueBox.jsx
try { (() => {
/**
 * DialogueBox — the hero surface. A translucent panel that floats over
 * scene art: speaker portrait, name plate, the spoken line, an optional
 * row of performance cues, and a pulsing advance indicator.
 */
function DialogueBox({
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
  style = {}
}) {
  const reverse = align === "right";
  return /*#__PURE__*/React.createElement("div", {
    onClick: onAdvance,
    style: {
      position: "relative",
      width: "100%",
      maxWidth: "var(--dialogue-max)",
      margin: "0 auto",
      display: "flex",
      flexDirection: reverse ? "row-reverse" : "row",
      gap: "var(--space-4)",
      alignItems: "flex-end",
      cursor: onAdvance ? "pointer" : "default",
      ...style
    }
  }, showPortrait && /*#__PURE__*/React.createElement(__ds_scope.Portrait, {
    src: portraitSrc,
    name: speaker,
    accent: accent,
    emotion: emotion,
    active: true,
    size: 120,
    style: {
      marginBottom: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: reverse ? "flex-end" : "flex-start",
      marginBottom: -10,
      marginLeft: reverse ? 0 : "var(--space-3)",
      marginRight: reverse ? "var(--space-3)" : 0,
      position: "relative",
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.NamePlate, {
    name: speaker,
    accent: accent,
    title: title,
    align: align
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-dialogue)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      border: "var(--border-hair) solid var(--border-subtle)",
      borderTop: "var(--border-thin) solid " + "color-mix(in oklab, " + accent + " 35%, var(--border-subtle))",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-panel)",
      padding: "var(--space-5) var(--space-5) var(--space-4)"
    }
  }, cues.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)",
      marginBottom: "var(--space-3)"
    }
  }, cues.map((c, i) => /*#__PURE__*/React.createElement(__ds_scope.CueChip, {
    key: i,
    label: typeof c === "string" ? c : c.label,
    kind: typeof c === "string" ? "gesture" : c.kind
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--type-dialogue-family)",
      fontSize: "var(--type-dialogue-size)",
      lineHeight: "var(--type-dialogue-leading)",
      color: "var(--text-primary)",
      textWrap: "pretty"
    }
  }, text), showContinue && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      marginTop: "var(--space-3)",
      marginBottom: -2
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 0,
      height: 0,
      borderLeft: "6px solid transparent",
      borderRight: "6px solid transparent",
      borderTop: "7px solid " + accent,
      filter: "drop-shadow(0 0 6px " + accent + ")",
      animation: "vg-advance 1.3s var(--ease-soft) infinite"
    }
  })))), /*#__PURE__*/React.createElement("style", null, `@keyframes vg-advance{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(3px);opacity:1}}`));
}
Object.assign(__ds_scope, { DialogueBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dialogue/DialogueBox.jsx", error: String((e && e.message) || e) }); }

// components/interaction/ChoiceList.jsx
try { (() => {
/**
 * ChoiceList — a vertical stack of selectable response options.
 * Each choice can carry a `hint` (consequence/skill tag) and a `tone`
 * ("neutral" | "bold" | "risk"). Options are number-keyed.
 */
function ChoiceList({
  choices = [],
  onSelect,
  selectedId = null,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      width: "100%",
      ...style
    }
  }, choices.map((c, i) => /*#__PURE__*/React.createElement(ChoiceItem, {
    key: c.id ?? i,
    index: i + 1,
    choice: c,
    selected: selectedId != null && selectedId === c.id,
    onSelect: () => !c.locked && onSelect && onSelect(c.id ?? i, c)
  })));
}
function ChoiceItem({
  index,
  choice,
  selected,
  onSelect
}) {
  const [hover, setHover] = React.useState(false);
  const tone = choice.tone || "neutral";
  const accent = tone === "risk" ? "var(--action)" : tone === "bold" ? "var(--accent)" : "var(--border-accent)";
  const locked = !!choice.locked;
  const active = (hover || selected) && !locked;
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: locked,
    onClick: onSelect,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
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
      cursor: locked ? "not-allowed" : "pointer",
      opacity: locked ? 0.5 : 1,
      transform: active ? "translateX(4px)" : "none",
      boxShadow: active ? "var(--shadow-card)" : "var(--shadow-sm)",
      transition: "transform var(--dur-fast) var(--ease-out), background var(--dur-fast), border-color var(--dur-fast)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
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
      transition: "background var(--dur-fast), color var(--dur-fast)"
    }
  }, locked ? "·" : index), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-narrative)",
      fontSize: "var(--text-base)",
      lineHeight: "var(--leading-snug)",
      color: active ? "var(--text-primary)" : "var(--text-secondary)"
    }
  }, choice.label), choice.hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      color: tone === "risk" ? "var(--action)" : "var(--text-muted)",
      fontWeight: "var(--weight-semibold)"
    }
  }, choice.hint)));
}
Object.assign(__ds_scope, { ChoiceList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interaction/ChoiceList.jsx", error: String((e && e.message) || e) }); }

// components/interaction/PlayerInputBar.jsx
try { (() => {
/**
 * PlayerInputBar — the player's composer. A horizontal row of quick
 * action buttons sits above a mode toggle (Say / Do), a text field for
 * typed dialogue or slash-commands, and a Send button. The signature
 * player surface for Vignette scenes.
 */
function PlayerInputBar({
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
  style = {}
}) {
  const isCmd = mode === "do";
  const ph = placeholder != null ? placeholder : isCmd ? "enter a command…" : "Say something as " + speaker + "…";
  const submit = () => {
    if (!disabled && value.trim() && onSubmit) onSubmit(value, mode);
  };
  const onKey = e => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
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
      ...style
    }
  }, actions.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      overflowX: "auto",
      paddingBottom: 2,
      scrollbarWidth: "thin"
    }
  }, actions.map((a, i) => /*#__PURE__*/React.createElement(ActionButton, {
    key: a.id ?? i,
    action: a,
    disabled: disabled
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(ModeToggle, {
    mode: mode,
    onModeChange: onModeChange
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
    value: value,
    onChange: onChange,
    onKeyDown: onKey,
    placeholder: ph,
    mono: isCmd,
    prefix: isCmd ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        color: accent
      }
    }, "/") : null,
    disabled: disabled
  })), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "action",
    disabled: disabled || !value.trim(),
    onClick: submit
  }, isCmd ? "Run" : "Speak")));
}
function ActionButton({
  action,
  disabled
}) {
  const [hover, setHover] = React.useState(false);
  const risk = action.tone === "risk";
  const color = risk ? "var(--action)" : "var(--accent)";
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: action.onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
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
      transition: "background var(--dur-fast), color var(--dur-fast)"
    }
  }, action.icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 13,
      height: 13
    }
  }, action.icon), action.label);
}
function ModeToggle({
  mode,
  onModeChange
}) {
  const opts = [{
    id: "say",
    label: "Say"
  }, {
    id: "do",
    label: "Do"
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      flex: "0 0 auto",
      padding: 3,
      gap: 2,
      background: "var(--surface-sunken)",
      borderRadius: "var(--radius-sm)",
      border: "var(--border-hair) solid var(--border-default)"
    }
  }, opts.map(o => {
    const on = mode === o.id;
    return /*#__PURE__*/React.createElement("button", {
      key: o.id,
      type: "button",
      onClick: () => onModeChange && onModeChange(o.id),
      style: {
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
        transition: "background var(--dur-fast), color var(--dur-fast)"
      }
    }, o.label);
  }));
}
Object.assign(__ds_scope, { PlayerInputBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interaction/PlayerInputBar.jsx", error: String((e && e.message) || e) }); }

// components/interaction/TensionMeter.jsx
try { (() => {
/**
 * TensionMeter — a horizontal gauge for scene state: tension, trust,
 * suspicion, an affinity track, etc. Auto-colors by value unless a
 * `tone` is forced. Reads high-stakes by default (rises toward danger).
 */
function TensionMeter({
  value = 50,
  label = "Tension",
  tone = "auto",
  invert = false,
  showValue = true,
  style = {}
}) {
  const pct = Math.max(0, Math.min(100, value));
  const level = invert ? 100 - pct : pct;
  const color = tone === "auto" ? level < 34 ? "var(--success)" : level < 67 ? "var(--warning)" : "var(--danger)" : tone === "calm" ? "var(--success)" : tone === "warn" ? "var(--warning)" : tone === "danger" ? "var(--danger)" : "var(--accent)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      width: "100%",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      fontWeight: "var(--weight-bold)",
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, label), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-xs)",
      color: color,
      fontWeight: 600
    }
  }, Math.round(pct))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      borderRadius: "var(--radius-pill)",
      background: "var(--surface-sunken)",
      border: "var(--border-hair) solid var(--border-default)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      width: pct + "%",
      borderRadius: "var(--radius-pill)",
      background: "linear-gradient(90deg, color-mix(in oklab, " + color + " 55%, transparent), " + color + ")",
      boxShadow: "0 0 12px color-mix(in oklab, " + color + " 60%, transparent)",
      transition: "width var(--dur-slow) var(--ease-out), background var(--dur-base)"
    }
  })));
}
Object.assign(__ds_scope, { TensionMeter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interaction/TensionMeter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/scene/player/SceneFrame.jsx
try { (() => {
/* SceneFrame — presentation-driven scaffold: background, sprite layer,
 * in-world chrome, meter, and the dock slot. Reads `present` to decide
 * layout (stage | prose | spotlight). The Director switcher is mounted
 * separately (a creator-preview control, not part of the scene). */

function VIcon({
  d
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, d);
}
const FrameIcons = {
  auto: /*#__PURE__*/React.createElement(VIcon, {
    d: /*#__PURE__*/React.createElement("polygon", {
      points: "5 3 19 12 5 21 5 3"
    })
  }),
  restart: /*#__PURE__*/React.createElement(VIcon, {
    d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 12a9 9 0 1 0 3-6.7L3 8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M3 3v5h5"
    }))
  })
};
function bgStyle(present) {
  const b = present.background || {};
  const tint = b.tint || "#2c2233";
  if (b.style === "void") {
    return "radial-gradient(120% 100% at 50% 30%, " + tint + " 0%, #070504 70%, #050302 100%)";
  }
  if (b.style === "paper") {
    return "linear-gradient(180deg, color-mix(in oklab, " + tint + " 70%, #110b08) 0%, #100b08 100%)";
  }
  return "radial-gradient(130% 100% at 50% 22%, color-mix(in oklab, " + tint + " 92%, #4a3a55) 0%, " + tint + " 44%, #18121b 80%, #110b12 100%)";
}
function MeterRail({
  value
}) {
  const pct = Math.max(0, Math.min(100, value));
  const color = pct < 34 ? "var(--success)" : pct < 67 ? "var(--warning)" : "var(--danger)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "clamp(12px,3vw,30px)",
      top: "18%",
      bottom: "18%",
      zIndex: 4,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      fontWeight: 700,
      letterSpacing: "var(--tracking-widest)",
      color: "var(--text-muted)",
      writingMode: "vertical-rl",
      transform: "rotate(180deg)"
    }
  }, "TENSION"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      width: 6,
      borderRadius: "var(--radius-pill)",
      background: "var(--surface-sunken)",
      border: "var(--border-hair) solid var(--border-default)",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: pct + "%",
      background: "linear-gradient(to top, " + color + ", color-mix(in oklab, " + color + " 40%, transparent))",
      boxShadow: "0 0 12px " + color,
      transition: "height var(--dur-slow) var(--ease-out), background var(--dur-base)"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-xs)",
      color: color,
      fontWeight: 600
    }
  }, Math.round(pct)));
}
function SceneFrame({
  present,
  content,
  sprites,
  tension,
  auto,
  onChrome,
  director,
  children
}) {
  const DS = window.VignetteDesignSystem_e4f6d8;
  const {
    TensionMeter,
    IconButton
  } = DS;
  const {
    SpriteFigure
  } = window.VG;
  const layout = present.layout || "stage";
  const isProse = layout === "prose";
  const showVignette = present.background && present.background.vignette;
  const meters = present.meters || {};
  const chrome = present.chrome || {};
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      background: bgStyle(present)
    }
  }, showVignette && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim-vignette)",
      pointerEvents: "none",
      zIndex: 1
    }
  }), present.sprites && present.sprites.show && sprites.map(s => /*#__PURE__*/React.createElement(SpriteFigure, {
    key: s.id + s.side,
    character: s.character,
    portraitKey: s.portraitKey,
    side: s.side,
    active: s.active,
    present: present
  })), !isProse && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim-bottom)",
      pointerEvents: "none",
      zIndex: 2
    }
  }), meters.show && meters.placement === "rail" && /*#__PURE__*/React.createElement(MeterRail, {
    value: tension
  }), chrome.show && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 6,
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      padding: "clamp(14px,3vw,26px)",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      minWidth: 0
    }
  }, chrome.title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontWeight: 700,
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, content.act, " \xB7 ", content.title), meters.show && meters.placement === "top" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "min(240px,42vw)"
    }
  }, /*#__PURE__*/React.createElement(TensionMeter, {
    value: tension,
    label: "Tension"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Auto-advance",
    variant: auto ? "accent" : "ghost",
    active: auto,
    onClick: () => onChrome("auto")
  }, FrameIcons.auto), /*#__PURE__*/React.createElement(IconButton, {
    label: "Restart scene",
    onClick: () => onChrome("restart")
  }, FrameIcons.restart))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "clamp(14px,3vw,26px)",
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 20
    }
  }, director), isProse ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      overflowY: "auto",
      zIndex: 5,
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "min(680px, 90vw)",
      padding: "clamp(72px,12vh,120px) 0 28vh"
    }
  }, children)) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 5,
      padding: "clamp(14px,3vw,30px)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, children));
}
window.SceneFrame = SceneFrame;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/scene/player/SceneFrame.jsx", error: String((e && e.message) || e) }); }

// ui_kits/scene/player/ScenePlayer.jsx
try { (() => {
/* ScenePlayer — the engine. Walks the content graph, holds meter state,
 * and renders each beat through whichever presentation is active. The
 * Director control swaps presentation live over the SAME content. */

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}
function Director({
  presentations,
  activeId,
  onPick
}) {
  const [open, setOpen] = React.useState(false);
  const active = presentations[activeId];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(o => !o),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      height: 36,
      padding: "0 14px",
      background: "var(--surface-overlay)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: "var(--border-thin) solid var(--border-accent)",
      borderRadius: "var(--radius-pill)",
      color: "var(--text-secondary)",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-xs)",
      fontWeight: 700,
      letterSpacing: "var(--tracking-wide)",
      cursor: "pointer",
      boxShadow: "var(--shadow-pop)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "var(--accent)",
      boxShadow: "var(--glow-amber)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)"
    }
  }, "DIRECTOR"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, active.name), /*#__PURE__*/React.createElement("span", {
    style: {
      transform: open ? "rotate(180deg)" : "none",
      transition: "transform var(--dur-fast)"
    }
  }, "\u25BE")), open && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 264,
      padding: 6,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      background: "var(--surface-overlay)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      border: "var(--border-hair) solid var(--border-subtle)",
      borderRadius: "var(--radius-md)",
      boxShadow: "var(--shadow-panel)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "6px 8px 8px",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      fontWeight: 700
    }
  }, "Presentation \xB7 same content"), Object.values(presentations).map(p => {
    const on = p.id === activeId;
    return /*#__PURE__*/React.createElement("button", {
      key: p.id,
      type: "button",
      onClick: () => {
        onPick(p.id);
        setOpen(false);
      },
      style: {
        textAlign: "left",
        padding: "8px 10px",
        borderRadius: "var(--radius-sm)",
        cursor: "pointer",
        background: on ? "var(--accent-soft)" : "transparent",
        border: "var(--border-hair) solid " + (on ? "var(--border-accent)" : "transparent"),
        color: "var(--text-primary)",
        display: "flex",
        flexDirection: "column",
        gap: 3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontSize: "var(--text-base)",
        fontWeight: 600,
        color: on ? "var(--accent)" : "var(--text-primary)"
      }
    }, p.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-ui)",
        fontSize: "var(--text-2xs)",
        lineHeight: 1.45,
        color: "var(--text-muted)"
      }
    }, p.blurb));
  })));
}
function ScenePlayer({
  content,
  presentations
}) {
  const DS = window.VignetteDesignSystem_e4f6d8;
  const {
    DialogueBox,
    NarrativeText,
    ChoiceList,
    Portrait,
    Button,
    CueChip
  } = DS;
  const {
    RevealText,
    resolveAccent,
    accentVar,
    fontVar,
    sizeVar
  } = window.VG;
  const beats = React.useMemo(() => {
    const m = {};
    content.beats.forEach(b => {
      m[b.id] = b;
    });
    return m;
  }, [content]);
  const seedTension = content.meters && content.meters[0] && content.meters[0].value || 0;
  const maxTension = content.meters && content.meters[0] && content.meters[0].max || 100;
  const [presentId, setPresentId] = React.useState("visual-novel");
  const [path, setPath] = React.useState([content.start]);
  const [tension, setTension] = React.useState(seedTension);
  const [step, setStep] = React.useState(0);
  const [auto, setAuto] = React.useState(false);
  const [portraits, setPortraits] = React.useState({});
  const [selections, setSelections] = React.useState({});
  const present = presentations[presentId] || Object.values(presentations)[0];
  const layout = present.layout || "stage";
  const curId = path[path.length - 1];
  const cur = beats[curId];
  const ended = cur.type !== "choice" && cur.next == null;
  const applyMeters = (effects, set) => setTension(t => {
    let v = t;
    if (effects && typeof effects.tension === "number") v += effects.tension;
    if (set && typeof set.tension === "number") v = set.tension;
    return clamp(v, 0, maxTension);
  });
  const enter = id => {
    const b = beats[id];
    if (!b) return;
    applyMeters(null, b.set);
    if (b.type === "dialogue" && b.portrait) setPortraits(p => ({
      ...p,
      [b.speaker]: b.portrait
    }));
    setPath(p => [...p, id]);
    setStep(s => s + 1);
  };
  const advance = () => {
    if (cur.type === "choice") return;
    if (cur.next) enter(cur.next);
  };
  const choose = (id, option) => {
    setSelections(s => ({
      ...s,
      [curId]: option
    }));
    applyMeters(option.effects, null);
    if (option.goto) enter(option.goto);
  };
  const reset = () => {
    setPath([content.start]);
    setTension(seedTension);
    setStep(s => s + 1);
    setPortraits({});
    setSelections({});
  };
  const onChrome = key => {
    if (key === "auto") setAuto(a => !a);else if (key === "restart") reset();
  };

  // Auto-advance passive beats.
  React.useEffect(() => {
    if (!auto || ended) return;
    if (cur.type === "choice") return;
    const delay = present.advance && present.advance.autoDelay || 2600;
    const t = setTimeout(() => {
      if (cur.next) enter(cur.next);
    }, delay);
    return () => clearTimeout(t);
  }, [auto, curId, ended, present]);

  // Keep prose manuscript scrolled to newest.
  React.useEffect(() => {
    if (layout !== "prose") return;
    const sc = document.getElementById("vg-scroll");
    if (sc) requestAnimationFrame(() => sc.scrollTo({
      top: sc.scrollHeight,
      behavior: "smooth"
    }));
  }, [step, layout, presentId]);

  // ---- on-stage sprite set ----
  const charKeys = Object.keys(content.characters);
  const focus = cur.type === "dialogue" || cur.type === "choice" ? cur.speaker : null;
  const portraitOf = k => portraits[k] || "default";
  let sprites = [];
  if (layout === "spotlight") {
    if (focus) sprites = [{
      id: focus,
      character: content.characters[focus],
      portraitKey: portraitOf(focus),
      side: "center",
      active: true
    }];
  } else {
    sprites = charKeys.map((k, i) => ({
      id: k,
      character: content.characters[k],
      portraitKey: portraitOf(k),
      side: k === content.player ? "left" : "right",
      active: focus === k
    }));
  }
  const dock = layout === "prose" ? renderProse({
    content,
    present,
    beats,
    path,
    selections,
    choose,
    advance,
    ended,
    DS,
    VG: window.VG
  }) : renderBeat({
    content,
    present,
    cur,
    step,
    advance,
    choose,
    ended,
    layout,
    DS,
    VG: window.VG
  });
  return /*#__PURE__*/React.createElement(window.SceneFrame, {
    present: present,
    content: content,
    sprites: sprites,
    tension: tension,
    auto: auto,
    onChrome: onChrome,
    director: /*#__PURE__*/React.createElement(Director, {
      presentations: presentations,
      activeId: presentId,
      onPick: setPresentId
    })
  }, dock);
}

/* ---------- beat layouts: stage + spotlight ---------- */
function renderBeat({
  content,
  present,
  cur,
  step,
  advance,
  choose,
  ended,
  layout,
  DS,
  VG
}) {
  const {
    DialogueBox,
    NarrativeText,
    ChoiceList,
    CueChip
  } = DS;
  const {
    RevealText,
    accentVar,
    fontVar,
    sizeVar
  } = VG;
  const ch = cur.speaker ? content.characters[cur.speaker] : null;
  const accent = VG.resolveAccent(ch, present);
  const rev = present.dialogue || {};
  const transition = present.transition || {};
  const wrap = node => /*#__PURE__*/React.createElement("div", {
    key: step,
    style: {
      animation: transition.type === "fade" ? "vg-fade-up var(--dur-slow) var(--ease-out) both" : "none"
    }
  }, node);
  if (cur.type === "narration") {
    const nar = present.narration || {};
    const big = nar.treatment === "fullscreen";
    return wrap(/*#__PURE__*/React.createElement("div", {
      onClick: advance,
      style: {
        cursor: "pointer",
        display: "flex",
        justifyContent: "center",
        padding: big ? "0 0 8vh" : "var(--space-5) var(--space-4)",
        minHeight: big ? "60vh" : "auto",
        alignItems: big ? "center" : "flex-end"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--dialogue-max)",
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: fontVar(nar.font),
        fontStyle: big ? "normal" : "italic",
        fontSize: big ? sizeVar(nar.size || "xl") : sizeVar(nar.size || "base"),
        lineHeight: "var(--leading-relaxed)",
        color: big ? "var(--text-primary)" : "var(--text-narrative)",
        textWrap: "pretty"
      }
    }, /*#__PURE__*/React.createElement(RevealText, {
      text: cur.text,
      reveal: rev.reveal,
      speed: rev.revealSpeed,
      dep: step
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: "var(--space-4)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-ui)",
        fontSize: "var(--text-2xs)",
        letterSpacing: "var(--tracking-widest)",
        textTransform: "uppercase",
        color: "var(--text-muted)"
      }
    }, ended ? "End of scene" : "Tap to continue")))));
  }
  if (cur.type === "choice") {
    return wrap(/*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        maxWidth: "var(--dialogue-max)",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)"
      }
    }, /*#__PURE__*/React.createElement(NarrativeText, {
      variant: "aside"
    }, cur.prompt), /*#__PURE__*/React.createElement(ChoiceList, {
      choices: cur.options,
      onSelect: (id, opt) => choose(id, opt)
    })));
  }

  // dialogue
  const align = cur.speaker === content.player ? "right" : "left";
  const textNode = /*#__PURE__*/React.createElement(RevealText, {
    text: cur.text,
    reveal: rev.reveal,
    speed: rev.revealSpeed,
    dep: step
  });
  if (layout === "spotlight") {
    const cues = cur.cues || [];
    return wrap(/*#__PURE__*/React.createElement("div", {
      onClick: advance,
      style: {
        cursor: "pointer",
        maxWidth: "min(900px,92vw)",
        margin: "0 auto",
        textAlign: "center",
        paddingBottom: "2vh",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-ui)",
        fontSize: "var(--text-2xs)",
        letterSpacing: "var(--tracking-widest)",
        textTransform: "uppercase",
        color: accent,
        fontWeight: 700
      }
    }, ch.name), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: fontVar(rev.font),
        fontWeight: 600,
        fontSize: sizeVar(rev.size || "2xl"),
        lineHeight: "var(--leading-tight)",
        color: "var(--text-primary)",
        textWrap: "balance",
        textShadow: "0 4px 30px rgba(0,0,0,0.6)"
      }
    }, textNode), cues.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: "var(--space-2)",
        flexWrap: "wrap",
        justifyContent: "center"
      }
    }, cues.map((c, i) => /*#__PURE__*/React.createElement(CueChip, {
      key: i,
      label: c.label,
      kind: c.kind,
      strong: true
    })))));
  }

  // stage / visual-novel
  return wrap(/*#__PURE__*/React.createElement(DialogueBox, {
    speaker: ch.name,
    title: ch.title,
    accent: accent,
    align: align,
    showPortrait: false,
    cues: cur.cues || [],
    text: textNode,
    onAdvance: advance
  }));
}

/* ---------- prose layout: accumulating manuscript ---------- */
function renderProse({
  content,
  present,
  beats,
  path,
  selections,
  choose,
  advance,
  ended,
  DS,
  VG
}) {
  const {
    NarrativeText,
    Portrait
  } = DS;
  const {
    RevealText
  } = VG;
  const rev = present.dialogue || {};
  const items = path.map((id, idx) => {
    const b = beats[id];
    const last = idx === path.length - 1;
    if (b.type === "narration") {
      return /*#__PURE__*/React.createElement("p", {
        key: id,
        style: {
          margin: "0 0 var(--space-5)",
          fontFamily: "var(--font-narrative)",
          fontStyle: "italic",
          fontSize: "var(--text-base)",
          lineHeight: "var(--leading-relaxed)",
          color: "var(--text-narrative)",
          textWrap: "pretty"
        }
      }, /*#__PURE__*/React.createElement(RevealText, {
        text: b.text,
        reveal: last ? "fade" : "instant",
        dep: id
      }));
    }
    if (b.type === "dialogue") {
      const ch = content.characters[b.speaker];
      const accent = VG.accentVar(ch.accent);
      const art = ch.portraits && ch.portraits[b.portrait];
      const cues = (b.cues || []).map(c => c.label).join(", ");
      return /*#__PURE__*/React.createElement("div", {
        key: id,
        style: {
          display: "flex",
          gap: "var(--space-3)",
          margin: "0 0 var(--space-5)",
          alignItems: "flex-start"
        }
      }, art ? /*#__PURE__*/React.createElement(Portrait, {
        src: art,
        name: ch.name,
        accent: accent,
        size: 40,
        shape: "circle"
      }) : /*#__PURE__*/React.createElement("span", {
        style: {
          width: 40
        }
      }), /*#__PURE__*/React.createElement("p", {
        style: {
          margin: 0,
          flex: 1,
          fontFamily: "var(--font-narrative)",
          fontSize: sizeVar18(),
          lineHeight: "var(--leading-relaxed)",
          color: "var(--text-primary)",
          textWrap: "pretty"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          color: accent,
          marginRight: 8
        }
      }, ch.name), /*#__PURE__*/React.createElement(RevealText, {
        text: b.text,
        reveal: last ? "fade" : "instant",
        dep: id
      }), cues && /*#__PURE__*/React.createElement("em", {
        style: {
          display: "block",
          marginTop: 4,
          fontSize: "var(--text-sm)",
          color: "var(--text-muted)"
        }
      }, "\u2014 ", cues, " \u2014")));
    }
    if (b.type === "choice") {
      const sel = selections[id];
      if (sel) {
        const ch = content.characters[content.player];
        return /*#__PURE__*/React.createElement("div", {
          key: id,
          style: {
            display: "flex",
            gap: "var(--space-3)",
            margin: "0 0 var(--space-5)"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            width: 40
          }
        }), /*#__PURE__*/React.createElement("p", {
          style: {
            margin: 0,
            flex: 1,
            fontFamily: "var(--font-narrative)",
            fontSize: sizeVar18(),
            lineHeight: "var(--leading-relaxed)",
            color: "var(--text-secondary)"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            color: "var(--speaker-azure)",
            marginRight: 8
          }
        }, ch.name), sel.label));
      }
      return /*#__PURE__*/React.createElement("div", {
        key: id,
        style: {
          margin: "var(--space-4) 0 var(--space-6)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-2)"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: "var(--font-ui)",
          fontSize: "var(--text-2xs)",
          letterSpacing: "var(--tracking-widest)",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          fontWeight: 700,
          marginBottom: 4
        }
      }, b.prompt), b.options.map((o, i) => /*#__PURE__*/React.createElement("button", {
        key: o.id,
        type: "button",
        onClick: () => choose(o.id, o),
        style: {
          textAlign: "left",
          padding: "10px 0",
          background: "none",
          border: "none",
          borderBottom: "var(--border-hair) solid var(--border-subtle)",
          cursor: "pointer",
          fontFamily: "var(--font-narrative)",
          fontSize: "var(--text-lg)",
          color: o.tone === "risk" ? "var(--action)" : "var(--text-secondary)",
          display: "flex",
          gap: 12
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-sm)",
          color: "var(--text-muted)"
        }
      }, i + 1), /*#__PURE__*/React.createElement("span", null, o.label))));
    }
    return null;
  });
  const curBeat = beats[path[path.length - 1]];
  const showContinue = curBeat.type !== "choice";
  return /*#__PURE__*/React.createElement("div", {
    id: "vg-manuscript"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-2xl)",
      color: "var(--text-primary)",
      marginBottom: "var(--space-2)"
    }
  }, content.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      fontWeight: 700,
      marginBottom: "var(--space-6)"
    }
  }, content.act), items, showContinue && /*#__PURE__*/React.createElement("div", {
    onClick: advance,
    style: {
      cursor: "pointer",
      paddingTop: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      color: ended ? "var(--text-muted)" : "var(--accent)",
      fontWeight: 700
    }
  }, ended ? "✦ End of scene" : "Continue ▾")));
}
function sizeVar18() {
  return "var(--text-lg)";
}
window.ScenePlayer = ScenePlayer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/scene/player/ScenePlayer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/scene/player/runtime.jsx
try { (() => {
/* Vignette scene runtime — pure helpers + atoms shared by SceneFrame
 * and ScenePlayer. Resolves creator JSON *roles* to design-system tokens
 * so a config can never inject raw color/font/CSS. Exposed on window.VG. */

const ACCENTS = {
  amber: 1,
  azure: 1,
  violet: 1,
  rose: 1,
  sage: 1,
  teal: 1
};
const FONTS = {
  narrative: "var(--font-narrative)",
  display: "var(--font-display)",
  ui: "var(--font-ui)"
};
const SIZES = {
  sm: "var(--text-sm)",
  base: "var(--text-base)",
  md: "var(--text-md)",
  lg: "var(--text-lg)",
  xl: "var(--text-xl)",
  "2xl": "var(--text-2xl)",
  "3xl": "var(--text-3xl)"
};
function accentVar(key) {
  return "var(--speaker-" + (ACCENTS[key] ? key : "amber") + ")";
}
function resolveAccent(character, present) {
  if (present && present.accentUsage === "mono") return "var(--paper-50)";
  return accentVar(character ? character.accent : "amber");
}
function fontVar(role) {
  return FONTS[role] || FONTS.narrative;
}
function sizeVar(key) {
  return SIZES[key] || SIZES.md;
}

/* Typewriter / fade / instant text reveal. */
function useReveal(text, mode, speed, dep) {
  const str = typeof text === "string" ? text : "";
  const [shown, setShown] = React.useState(mode === "typewriter" ? "" : str);
  const [done, setDone] = React.useState(mode !== "typewriter");
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (mode !== "typewriter") {
      setShown(str);
      setDone(true);
      return;
    }
    setShown("");
    setDone(false);
    let i = 0;
    const cps = Math.max(8, speed || 40);
    const id = setInterval(() => {
      i += 1;
      setShown(str.slice(0, i));
      if (i >= str.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 1000 / cps);
    ref.current = id;
    return () => clearInterval(id);
  }, [str, mode, speed, dep]);
  const skip = () => {
    if (ref.current) clearInterval(ref.current);
    setShown(str);
    setDone(true);
  };
  return {
    shown,
    done,
    skip
  };
}

/* Renders revealed text with an optional caret (typewriter) or fade-in. */
function RevealText({
  text,
  reveal,
  speed,
  dep,
  style
}) {
  const {
    shown,
    done
  } = useReveal(text, reveal, speed, dep);
  if (reveal === "fade") {
    return /*#__PURE__*/React.createElement("span", {
      key: dep,
      style: {
        ...style,
        animation: "vg-fade-up var(--dur-slow) var(--ease-out) both"
      }
    }, text);
  }
  if (reveal === "typewriter") {
    return /*#__PURE__*/React.createElement("span", {
      style: style
    }, shown, !done && /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        opacity: 0.7,
        animation: "vg-caret 0.9s steps(1) infinite"
      }
    }, "\u258C"));
  }
  return /*#__PURE__*/React.createElement("span", {
    style: style
  }, text);
}

/* A character figure on the stage. Real portrait art masked to melt into
 * the scene; tinted-initial placeholder when a character has no art. */
function SpriteFigure({
  character,
  portraitKey,
  side,
  active,
  present
}) {
  const accent = accentVar(character.accent);
  const src = character.portraits && character.portraits[portraitKey];
  const scale = present.sprites && present.sprites.scale || 1;
  const dim = present.sprites && present.sprites.dimInactive && !active;
  const enter = present.sprites && present.sprites.enter || "fade-rise";
  const anim = enter === "cut" ? "none" : enter === "fade" ? "vg-fade var(--dur-base) var(--ease-soft) both" : "vg-rise var(--dur-scene) var(--ease-out) both";
  const common = {
    position: "absolute",
    bottom: 0,
    filter: dim ? "saturate(0.5) brightness(0.58)" : "none",
    opacity: dim ? 0.82 : 1,
    transition: "filter var(--dur-scene) var(--ease-soft), opacity var(--dur-scene)",
    pointerEvents: "none",
    zIndex: active ? 3 : 2
  };
  if (side === "center") {
    common.left = "50%";
    common.transform = "translateX(-50%)";
  } else {
    common[side] = "clamp(0px, 4vw, 80px)";
  }
  common.width = "clamp(220px, " + 30 * scale + "vw, " + Math.round(360 * scale) + "px)";
  common.height = "min(" + 82 * scale + "%, " + Math.round(640 * scale) + "px)";
  if (src) {
    return /*#__PURE__*/React.createElement("div", {
      key: portraitKey + side,
      style: {
        ...common,
        animation: anim
      }
    }, active && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        inset: "6% 4% 0",
        borderRadius: "50%",
        background: "radial-gradient(60% 50% at 50% 32%, color-mix(in oklab, " + accent + " 38%, transparent), transparent 72%)",
        filter: "blur(18px)",
        zIndex: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 1,
        backgroundImage: "url('" + src + "')",
        backgroundSize: "cover",
        backgroundPosition: "50% 8%",
        WebkitMaskImage: "linear-gradient(to bottom, #000 58%, transparent 100%), linear-gradient(to right, transparent, #000 14%, #000 86%, transparent)",
        WebkitMaskComposite: "source-in",
        maskImage: "linear-gradient(to bottom, #000 58%, transparent 100%), linear-gradient(to right, transparent, #000 14%, #000 86%, transparent)",
        maskComposite: "intersect"
      }
    }));
  }

  // placeholder figure
  return /*#__PURE__*/React.createElement("div", {
    key: "ph" + side,
    style: {
      ...common,
      borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
      overflow: "hidden",
      background: "linear-gradient(to top, color-mix(in oklab, " + accent + " 26%, var(--ink-850)) 0%, color-mix(in oklab, " + accent + " 10%, var(--ink-900)) 42%, transparent 100%)",
      WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
      maskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      paddingTop: "clamp(28px,7vh,72px)",
      animation: anim
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(72px,13vw,150px)",
      lineHeight: 1,
      color: "color-mix(in oklab, " + accent + " 55%, var(--paper-50))",
      opacity: 0.45,
      textShadow: "0 8px 40px rgba(0,0,0,0.5)"
    }
  }, (character.name || "?").charAt(0)));
}
window.VG = {
  accentVar,
  resolveAccent,
  fontVar,
  sizeVar,
  useReveal,
  RevealText,
  SpriteFigure
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/scene/player/runtime.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.CueChip = __ds_scope.CueChip;

__ds_ns.NarrativeText = __ds_scope.NarrativeText;

__ds_ns.DialogueBox = __ds_scope.DialogueBox;

__ds_ns.NamePlate = __ds_scope.NamePlate;

__ds_ns.Portrait = __ds_scope.Portrait;

__ds_ns.ChoiceList = __ds_scope.ChoiceList;

__ds_ns.PlayerInputBar = __ds_scope.PlayerInputBar;

__ds_ns.TensionMeter = __ds_scope.TensionMeter;

})();
