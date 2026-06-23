/* SceneFrame — presentation-driven scaffold: background, sprite layer,
 * in-world chrome, meter, and the dock slot. Reads `present` to decide
 * layout (stage | prose | spotlight). The Director switcher is mounted
 * separately (a creator-preview control, not part of the scene). */

function VIcon({ d }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
}
const FrameIcons = {
  auto: <VIcon d={<polygon points="5 3 19 12 5 21 5 3" />} />,
  restart: <VIcon d={<><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>} />,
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

function MeterRail({ value }) {
  const pct = Math.max(0, Math.min(100, value));
  const color = pct < 34 ? "var(--success)" : pct < 67 ? "var(--warning)" : "var(--danger)";
  return (
    <div style={{ position: "absolute", left: "clamp(12px,3vw,30px)", top: "18%", bottom: "18%", zIndex: 4, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", fontWeight: 700, letterSpacing: "var(--tracking-widest)", color: "var(--text-muted)", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>TENSION</span>
      <div style={{ flex: 1, width: 6, borderRadius: "var(--radius-pill)", background: "var(--surface-sunken)", border: "var(--border-hair) solid var(--border-default)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: pct + "%", background: "linear-gradient(to top, " + color + ", color-mix(in oklab, " + color + " 40%, transparent))", boxShadow: "0 0 12px " + color, transition: "height var(--dur-slow) var(--ease-out), background var(--dur-base)" }} />
      </div>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: color, fontWeight: 600 }}>{Math.round(pct)}</span>
    </div>
  );
}

function SceneFrame({ present, content, sprites, tension, auto, onChrome, director, children }) {
  const DS = window.VignetteDesignSystem_e4f6d8;
  const { TensionMeter, IconButton } = DS;
  const { SpriteFigure } = window.VG;
  const layout = present.layout || "stage";
  const isProse = layout === "prose";
  const showVignette = present.background && present.background.vignette;
  const meters = present.meters || {};
  const chrome = present.chrome || {};

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: bgStyle(present) }}>
      {showVignette && <div style={{ position: "absolute", inset: 0, background: "var(--scrim-vignette)", pointerEvents: "none", zIndex: 1 }} />}

      {/* Sprite layer */}
      {present.sprites && present.sprites.show && sprites.map((s) => (
        <SpriteFigure key={s.id + s.side} character={s.character} portraitKey={s.portraitKey} side={s.side} active={s.active} present={present} />
      ))}

      {/* Bottom protection scrim (not in prose) */}
      {!isProse && <div style={{ position: "absolute", inset: 0, background: "var(--scrim-bottom)", pointerEvents: "none", zIndex: 2 }} />}

      {/* Meter rail (spotlight) */}
      {meters.show && meters.placement === "rail" && <MeterRail value={tension} />}

      {/* In-world chrome */}
      {chrome.show && (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 6, display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "clamp(14px,3vw,26px)", gap: "var(--space-4)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", minWidth: 0 }}>
            {chrome.title && (
              <span style={{ fontFamily: "var(--font-ui)", fontWeight: 700, fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)" }}>
                {content.act} · {content.title}
              </span>
            )}
            {meters.show && meters.placement === "top" && (
              <div style={{ width: "min(240px,42vw)" }}><TensionMeter value={tension} label="Tension" /></div>
            )}
          </div>
          <div style={{ display: "flex", gap: "var(--space-2)", flex: "0 0 auto" }}>
            <IconButton label="Auto-advance" variant={auto ? "accent" : "ghost"} active={auto} onClick={() => onChrome("auto")}>{FrameIcons.auto}</IconButton>
            <IconButton label="Restart scene" onClick={() => onChrome("restart")}>{FrameIcons.restart}</IconButton>
          </div>
        </div>
      )}

      {/* Director (creator-preview switcher) — always reachable, top-center */}
      <div style={{ position: "absolute", top: "clamp(14px,3vw,26px)", left: "50%", transform: "translateX(-50%)", zIndex: 20 }}>{director}</div>

      {/* Dock / manuscript */}
      {isProse ? (
        <div style={{ position: "absolute", inset: 0, overflowY: "auto", zIndex: 5, display: "flex", justifyContent: "center" }}>
          <div style={{ width: "min(680px, 90vw)", padding: "clamp(72px,12vh,120px) 0 28vh" }}>{children}</div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 5, padding: "clamp(14px,3vw,30px)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>{children}</div>
      )}
    </div>
  );
}

window.SceneFrame = SceneFrame;
