/* Vignette scene runtime — pure helpers + atoms shared by SceneFrame
 * and ScenePlayer. Resolves creator JSON *roles* to design-system tokens
 * so a config can never inject raw color/font/CSS. Exposed on window.VG. */

const ACCENTS = { amber: 1, azure: 1, violet: 1, rose: 1, sage: 1, teal: 1 };
const FONTS = { narrative: "var(--font-narrative)", display: "var(--font-display)", ui: "var(--font-ui)" };
const SIZES = {
  sm: "var(--text-sm)", base: "var(--text-base)", md: "var(--text-md)", lg: "var(--text-lg)",
  xl: "var(--text-xl)", "2xl": "var(--text-2xl)", "3xl": "var(--text-3xl)",
};

function accentVar(key) { return "var(--speaker-" + (ACCENTS[key] ? key : "amber") + ")"; }
function resolveAccent(character, present) {
  if (present && present.accentUsage === "mono") return "var(--paper-50)";
  return accentVar(character ? character.accent : "amber");
}
function fontVar(role) { return FONTS[role] || FONTS.narrative; }
function sizeVar(key) { return SIZES[key] || SIZES.md; }

/* Typewriter / fade / instant text reveal. */
function useReveal(text, mode, speed, dep) {
  const str = typeof text === "string" ? text : "";
  const [shown, setShown] = React.useState(mode === "typewriter" ? "" : str);
  const [done, setDone] = React.useState(mode !== "typewriter");
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (mode !== "typewriter") { setShown(str); setDone(true); return; }
    setShown(""); setDone(false);
    let i = 0;
    const cps = Math.max(8, speed || 40);
    const id = setInterval(() => {
      i += 1;
      setShown(str.slice(0, i));
      if (i >= str.length) { clearInterval(id); setDone(true); }
    }, 1000 / cps);
    ref.current = id;
    return () => clearInterval(id);
  }, [str, mode, speed, dep]);
  const skip = () => { if (ref.current) clearInterval(ref.current); setShown(str); setDone(true); };
  return { shown, done, skip };
}

/* Renders revealed text with an optional caret (typewriter) or fade-in. */
function RevealText({ text, reveal, speed, dep, style }) {
  const { shown, done } = useReveal(text, reveal, speed, dep);
  if (reveal === "fade") {
    return <span key={dep} style={{ ...style, animation: "vg-fade-up var(--dur-slow) var(--ease-out) both" }}>{text}</span>;
  }
  if (reveal === "typewriter") {
    return (
      <span style={style}>
        {shown}
        {!done && <span aria-hidden="true" style={{ opacity: 0.7, animation: "vg-caret 0.9s steps(1) infinite" }}>▌</span>}
      </span>
    );
  }
  return <span style={style}>{text}</span>;
}

/* A character figure on the stage. Real portrait art masked to melt into
 * the scene; tinted-initial placeholder when a character has no art. */
function SpriteFigure({ character, portraitKey, side, active, present }) {
  const accent = accentVar(character.accent);
  const src = character.portraits && character.portraits[portraitKey];
  const scale = (present.sprites && present.sprites.scale) || 1;
  const dim = present.sprites && present.sprites.dimInactive && !active;
  const enter = (present.sprites && present.sprites.enter) || "fade-rise";
  const anim =
    enter === "cut" ? "none"
    : enter === "fade" ? "vg-fade var(--dur-base) var(--ease-soft) both"
    : "vg-rise var(--dur-scene) var(--ease-out) both";

  const common = {
    position: "absolute",
    bottom: 0,
    filter: dim ? "saturate(0.5) brightness(0.58)" : "none",
    opacity: dim ? 0.82 : 1,
    transition: "filter var(--dur-scene) var(--ease-soft), opacity var(--dur-scene)",
    pointerEvents: "none",
    zIndex: active ? 3 : 2,
  };
  if (side === "center") {
    common.left = "50%";
    common.transform = "translateX(-50%)";
  } else {
    common[side] = "clamp(0px, 4vw, 80px)";
  }
  common.width = "clamp(220px, " + (30 * scale) + "vw, " + Math.round(360 * scale) + "px)";
  common.height = "min(" + (82 * scale) + "%, " + Math.round(640 * scale) + "px)";

  if (src) {
    return (
      <div key={portraitKey + side} style={{ ...common, animation: anim }}>
        {active && (
          <div style={{
            position: "absolute", inset: "6% 4% 0", borderRadius: "50%",
            background: "radial-gradient(60% 50% at 50% 32%, color-mix(in oklab, " + accent + " 38%, transparent), transparent 72%)",
            filter: "blur(18px)", zIndex: 0,
          }} />
        )}
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          backgroundImage: "url('" + src + "')",
          backgroundSize: "cover",
          backgroundPosition: "50% 8%",
          WebkitMaskImage: "linear-gradient(to bottom, #000 58%, transparent 100%), linear-gradient(to right, transparent, #000 14%, #000 86%, transparent)",
          WebkitMaskComposite: "source-in",
          maskImage: "linear-gradient(to bottom, #000 58%, transparent 100%), linear-gradient(to right, transparent, #000 14%, #000 86%, transparent)",
          maskComposite: "intersect",
        }} />
      </div>
    );
  }

  // placeholder figure
  return (
    <div key={"ph" + side} style={{
      ...common,
      borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
      overflow: "hidden",
      background: "linear-gradient(to top, color-mix(in oklab, " + accent + " 26%, var(--ink-850)) 0%, color-mix(in oklab, " + accent + " 10%, var(--ink-900)) 42%, transparent 100%)",
      WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
      maskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
      display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "clamp(28px,7vh,72px)",
      animation: anim,
    }}>
      <span style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(72px,13vw,150px)", lineHeight: 1,
        color: "color-mix(in oklab, " + accent + " 55%, var(--paper-50))", opacity: 0.45,
        textShadow: "0 8px 40px rgba(0,0,0,0.5)",
      }}>{(character.name || "?").charAt(0)}</span>
    </div>
  );
}

window.VG = { accentVar, resolveAccent, fontVar, sizeVar, useReveal, RevealText, SpriteFigure };
