/* SceneFrame — the presentation-driven scaffold. It reads `present` to
 * decide the stage (background art vs. paper vs. void), lays down the
 * sprite layer, the protection scrims, the in-world chrome (act/title +
 * meter + icon buttons), and finally the dock slot the active layout
 * fills. The Director picker mounts on top. */

import React from "react";
import type { Character, Presentation, SceneContent } from "./types";
import { SpriteFigure, type Placement } from "./runtime/SpriteFigure";
import { TensionMeter, IconButton } from "./components/atoms";
import { Tooltip } from "./components/Tooltip";
import { assetUrl } from "./runtime/portraits";
import { prefersReducedMotion } from "./runtime/tokens";

/* Looping background video. Sits over the still-image fallback and starts as
 * soon as the browser allows (muted autoplay), falling back to the image if it
 * can't play. Persists across beats so playback isn't interrupted. */
function SceneVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    v.addEventListener("canplay", tryPlay);
    return () => v.removeEventListener("canplay", tryPlay);
  }, [src]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      style={{ position: "absolute", inset: 0, zIndex: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", filter: "saturate(0.92) brightness(0.7)" }}
    />
  );
}

export interface StageSprite {
  id: string;
  character: Character;
  portraitKey: string;
  placement: Placement;
}

function VIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
const Icons = {
  auto: (
    <VIcon>
      <polygon points="5 3 19 12 5 21 5 3" />
    </VIcon>
  ),
  restart: (
    <VIcon>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </VIcon>
  ),
};

function gradientBg(present: Presentation): string {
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

export function SceneFrame({
  present,
  content,
  sprites,
  narration,
  tension,
  narrow = false,
  auto,
  onChrome,
  onStageAdvance,
  director,
  transport,
  children,
}: {
  present: Presentation;
  content: SceneContent;
  sprites: StageSprite[];
  narration: boolean;
  tension: number;
  narrow?: boolean;
  auto: boolean;
  onChrome: (key: string) => void;
  onStageAdvance?: () => void;
  director: React.ReactNode;
  transport: React.ReactNode;
  children: React.ReactNode;
}) {
  const layout = present.layout || "stage";
  const isProse = layout === "prose";
  const isSpotlight = layout === "spotlight";
  const bg = present.background || {};
  // The manuscript page's top colour (matches gradientBg's paper top), so the
  // mobile top scrim blends into the background instead of reading as a bar.
  const proseTop = "color-mix(in oklab, " + (bg.tint || "#1c1610") + " 70%, #110b08)";
  const showSceneArt = bg.style === "scene" && !!content.background;
  const sceneVideo = showSceneArt ? assetUrl(content.backgroundVideo) : undefined;
  const showVignette = bg.vignette;
  const meters = present.meters || {};
  const chrome = present.chrome || {};
  const showSprites = !!(present.sprites && present.sprites.show);

  // Measure the bottom dock so the character figures can anchor their feet to
  // the top edge of the dialogue box (exposed as `--vg-floor`) instead of
  // floating at a fixed height. Figures tuck a little behind the box top.
  const dockRef = React.useRef<HTMLDivElement>(null);
  const [floorPx, setFloorPx] = React.useState(200);
  React.useLayoutEffect(() => {
    const el = dockRef.current;
    if (!el || isProse) return;
    const measure = () => setFloorPx(Math.max(120, el.offsetHeight - 78));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isProse]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: gradientBg(present), ["--vg-floor" as string]: floorPx + "px" }}>
      {/* Scene art — still image as the base/fallback, looping video over it */}
      {showSceneArt && (
        <div style={{ position: "absolute", inset: 0, zIndex: 0, backgroundImage: "url('" + content.background + "')", backgroundSize: "cover", backgroundPosition: "50% 42%", filter: "saturate(0.92) brightness(0.7)" }} />
      )}
      {showSceneArt && sceneVideo && !prefersReducedMotion() && <SceneVideo src={sceneVideo} poster={content.background} />}
      {/* Atmospheric wash so figures + text sit on the art */}
      {showSceneArt && <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "linear-gradient(180deg, color-mix(in oklab, #18121b 55%, transparent) 0%, transparent 30%, color-mix(in oklab, #110b12 60%, transparent) 100%)" }} />}

      {/* Spotlight: the location stays in frame but is pushed well back behind a
          dark wash, and a warm overhead pool of light falls on the lone speaker
          standing center stage — everything outside the cone reads as void. */}
      {isSpotlight && <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "color-mix(in oklab, #080504 78%, transparent)", pointerEvents: "none" }} />}
      {isSpotlight && <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "radial-gradient(40% 56% at 50% 44%, color-mix(in oklab, #ffe7c8 16%, transparent) 0%, transparent 70%)", pointerEvents: "none" }} />}

      {showVignette && <div style={{ position: "absolute", inset: 0, background: "var(--scrim-vignette)", pointerEvents: "none", zIndex: 1 }} />}

      {/* Sprite layer */}
      {showSprites && (
        <div style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none" }}>
          {sprites.map((s) => (
            <SpriteFigure key={s.id} character={s.character} portraitKey={s.portraitKey} placement={s.placement} narration={narration} present={present} narrow={narrow} />
          ))}
        </div>
      )}

      {/* Bottom protection scrim (not prose) */}
      {!isProse && <div style={{ position: "absolute", inset: 0, background: "var(--scrim-bottom)", pointerEvents: "none", zIndex: 2 }} />}

      {/* Top protection scrim — the manuscript's mirror of the bottom fade.
          On phones the title/act header and scrolling lines pass under the
          centered Director + fixed buttons; this band (tinted to the page so it
          reads as the background, not a bar) lets them dissolve up into it. */}
      {isProse && narrow && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 120,
            zIndex: 6,
            pointerEvents: "none",
            background:
              "linear-gradient(to bottom, " +
              proseTop +
              " 0%, color-mix(in oklab, " +
              proseTop +
              " 55%, transparent) 46%, transparent 100%)",
          }}
        />
      )}

      {/* Click-anywhere advance — sits over the stage, under the dock + chrome
          so buttons and choices still get their own clicks. */}
      {onStageAdvance && <div onClick={onStageAdvance} style={{ position: "absolute", inset: 0, zIndex: 4, cursor: "pointer" }} aria-hidden="true" />}

      {/* In-world chrome. On phones the centered Director pill owns the top
          band, so the whole chrome row drops below it (via paddingTop) — keeping
          the act title and the icon buttons on one line, clear of the pill. */}
      {chrome.show && (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 6, display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "clamp(14px,3vw,26px)", paddingTop: narrow ? 62 : "clamp(14px,3vw,26px)", gap: "var(--space-4)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", minWidth: 0 }}>
            {chrome.title && (
              <span style={{ fontFamily: "var(--font-ui)", fontWeight: 700, fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)" }}>
                {content.act} · {content.title}
              </span>
            )}
            {meters.show && meters.placement === "top" && (
              <div style={{ width: "min(240px,42vw)" }}>
                <TensionMeter value={tension} label="Tension" />
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: "var(--space-2)", flex: "0 0 auto" }}>
            <Tooltip label={auto ? "Pause" : "Auto-advance"} keyHint="K" placement="bottom">
              <IconButton label="Auto-advance" variant={auto ? "accent" : "ghost"} active={auto} onClick={() => onChrome("auto")}>
                {Icons.auto}
              </IconButton>
            </Tooltip>
            <Tooltip label="Restart" placement="bottom">
              <IconButton label="Restart scene" onClick={() => onChrome("restart")}>
                {Icons.restart}
              </IconButton>
            </Tooltip>
          </div>
        </div>
      )}

      {/* Director (creator-preview switcher) */}
      <div style={{ position: "absolute", top: "clamp(14px,3vw,26px)", left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>{director}</div>

      {/* Dock / manuscript */}
      {isProse ? (
        // Click-anywhere advance for the manuscript: the whole scroll surface
        // forwards a beat (no-ops on choices, absent at the end of the scene).
        // Choice buttons still receive their own click; the bubble is harmless.
        // The region stops short of the bottom so no line ever scrolls beneath
        // the transport dock, and both edges fade so text dissolves into the
        // chrome rather than clipping against it.
        <div
          id="vg-scroll"
          onClick={onStageAdvance}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: "clamp(84px, 11vh, 110px)",
            overflowY: "auto",
            zIndex: 5,
            display: "flex",
            justifyContent: "center",
            cursor: onStageAdvance ? "pointer" : "default",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 64px, #000 calc(100% - 24px), transparent 100%)",
            maskImage: "linear-gradient(to bottom, transparent 0, #000 64px, #000 calc(100% - 24px), transparent 100%)",
          }}
        >
          {/* Top padding clears the chrome band — the centered Director and the
              fixed buttons — so the manuscript's title/act header doesn't slide
              up under them (the column is nearly full-width on phones). */}
          <div style={{ width: "min(680px, 92vw)", padding: narrow ? "108px 0 120px" : "clamp(88px,12vh,124px) 0 clamp(180px,24vh,280px)" }}>{children}</div>
        </div>
      ) : isSpotlight ? (
        // The lit column sits centered in the frame — portrait above the line —
        // rather than docked at the bottom, so the speaker owns the empty space
        // the stripped-back stage opens up. The whole field advances on click.
        <div
          onClick={onStageAdvance}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: "clamp(84px,11vh,110px)",
            zIndex: 5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(20px,5vh,64px) clamp(16px,4vw,40px)",
            cursor: onStageAdvance ? "pointer" : "default",
          }}
        >
          <div style={{ width: "min(820px, 92vw)" }}>{children}</div>
        </div>
      ) : (
        <div ref={dockRef} style={{ position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 5, padding: "clamp(14px,3vw,30px)", paddingBottom: "clamp(74px,10vh,96px)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>{children}</div>
      )}

      {/* Transport (back / auto / forward) — docked bottom-center */}
      <div style={{ position: "absolute", bottom: "clamp(12px,2.4vw,20px)", left: "50%", transform: "translateX(-50%)", zIndex: 30 }}>{transport}</div>
    </div>
  );
}
