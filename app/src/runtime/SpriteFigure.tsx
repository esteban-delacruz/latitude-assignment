/* A character figure standing on the stage. The hero portraits are
 * transparent cutouts — rendered clean, bottom-anchored, with a soft fade
 * where the bust meets the scrim. Framed art (the thug) is edge-masked
 * instead so its flat background melts into the scene. The active speaker
 * gets an accent glow and full saturation; everyone else desaturates.
 *
 * When a character changes expression, the swap plays a transition chosen
 * from the *action* in the expression name: drawing a blade or raging
 * "strikes" in; casting "blooms"; a shock "jolts"; everything else settles
 * softly. The element is keyed by the portrait, so React remounts it and
 * the animation replays on every change. */

import React from "react";
import type { Character, Presentation } from "../types";
import { accentVar } from "./tokens";
import { portraitUrl } from "./portraits";

export interface Placement {
  /** left/right + bottom offsets, already resolved to CSS. */
  pos: React.CSSProperties;
  /** 1 = front; smaller = further back. */
  scale: number;
  /** 0 = front-most; higher = deeper in the cluster. */
  depth: number;
  active: boolean;
  /** The most-recent speaker on this character's side — kept enlarged + forward. */
  enlarged?: boolean;
}

/** Pick a swap animation from the action implied by the expression key. */
function actionAnimation(portraitKey: string, enter: string): string {
  if (enter === "cut") return "none";
  const k = portraitKey.toLowerCase();
  if (/(rage|angry|fierce|manic|combat|draw|glare|slam|dual|blade|strike)/.test(k))
    return "vg-strike var(--dur-slow) var(--ease-emph) both";
  if (/(cast|flame|ember|smolder|burn)/.test(k)) return "vg-cast var(--dur-slow) var(--ease-out) both";
  if (/(shock|surprise|jolt|gasp)/.test(k)) return "vg-jolt var(--dur-base) var(--ease-emph) both";
  return "vg-soft var(--dur-slow) var(--ease-out) both";
}

const BOTTOM_FADE = "linear-gradient(to bottom, #000 93%, transparent 100%)";
const EDGE_MASK =
  "linear-gradient(to bottom,#000 52%,transparent 100%),linear-gradient(to right,transparent,#000 14%,#000 86%,transparent)";

export function SpriteFigure({
  character,
  portraitKey,
  placement,
  narration,
  present,
  narrow = false,
}: {
  character: Character;
  portraitKey: string;
  placement: Placement;
  narration: boolean;
  present: Presentation;
  /** Phone-width: a tighter size envelope so the lone figure per side reads
   *  as a presence without swallowing the screen. */
  narrow?: boolean;
}) {
  const accent = accentVar(character.accent);
  const sprites = present.sprites || {};
  const baseScale = sprites.scale ?? 1;
  const scale = baseScale * placement.scale;
  const enter = sprites.enter || "fade-rise";
  const dimInactive = sprites.dimInactive !== false;
  const cutout = character.sprite?.cutout !== false;

  const solo = !!sprites.soloSpeaker;
  const side: "left" | "right" = placement.pos.right != null ? "right" : "left";
  const isActive = placement.active && !narration;
  // The last speaker on each side stays enlarged + forward; the current speaker
  // is also enlarged and additionally lit (glow + full light). Everyone else on
  // a side recedes, so only one figure per side is ever large at a time.
  const isEnlarged = !!placement.enlarged || isActive;
  const depthDim = placement.depth > 0;

  let opacity: number;
  let dimFilter: string;
  if (isActive) {
    // The current speaker is fully solid — nothing behind bleeds through.
    opacity = 1;
    dimFilter = "";
  } else if (isEnlarged) {
    // enlarged and present, but not lit as the current speaker
    opacity = 0.9;
    dimFilter = "saturate(0.72) brightness(0.8) ";
  } else if (narration) {
    opacity = 0.6;
    dimFilter = "saturate(0.55) brightness(0.66) ";
  } else if (!dimInactive) {
    opacity = 0.8;
    dimFilter = "";
  } else {
    // Figures behind the focused speaker recede well back so they don't
    // show through its edges.
    opacity = depthDim ? 0.28 : 0.4;
    dimFilter = "saturate(0.35) brightness(0.46) ";
  }

  const url = portraitUrl(character.sprite?.portraits[portraitKey]);
  const strikeDir = (placement.pos.right ? 18 : -18) + "px";

  // Enlarged figures lean toward center — anchored at the outer (offstage) edge
  // so they bulge inward, not off-screen. Spotlight is a solo close-up already,
  // so it opts out.
  const activeScale = isEnlarged && !solo ? 1.15 : 1;
  const transformOrigin = solo ? "center bottom" : side === "right" ? "right bottom" : "left bottom";
  const baseTransform = (placement.pos.transform as string) || "";

  const frame: React.CSSProperties = {
    position: "absolute",
    bottom: 0,
    opacity,
    zIndex: isActive ? 20 : isEnlarged ? 15 : 10 - placement.depth,
    transformOrigin,
    transition: "opacity var(--dur-scene) var(--ease-soft), transform var(--dur-scene) var(--ease-emph), bottom var(--dur-base) var(--ease-soft)",
    pointerEvents: "none",
    ["--strike-dir" as string]: strikeDir,
    ...placement.pos,
    transform: (baseTransform + " scale(" + activeScale + ")").trim(),
  };

  // Directional separation shadow follows the cutout's alpha, casting onto the
  // figure tucked behind it so overlapping characters stay distinct. The active
  // (then enlarged) figure gets a grounding shadow to lift it off the rest.
  const sep = side === "right"
    ? "drop-shadow(-11px 5px 13px rgba(0,0,0,0.6))"
    : "drop-shadow(11px 5px 13px rgba(0,0,0,0.6))";
  const popFilter = isActive
    ? "drop-shadow(0 16px 26px rgba(0,0,0,0.5)) "
    : isEnlarged
      ? "drop-shadow(0 12px 20px rgba(0,0,0,0.45)) "
      : "";
  const artFilter = dimFilter + popFilter + sep;

  // cutout = transparent bust (contain, bottom-anchored, soft chest fade);
  // framed = flat-background art (cover + edge mask so it melts).
  // On phones a single bust shows per side, so the figures can run large — and
  // the active speaker runs larger still, stepping forward out of the pair.
  const figScale = scale * (narrow && isActive ? 1.22 : 1);
  const cutW = narrow
    ? "clamp(" + Math.round(150 * figScale) + "px, " + Math.round(46 * figScale) + "vw, " + Math.round(260 * figScale) + "px)"
    : "clamp(210px, " + 28 * scale + "vw, " + Math.round(360 * scale) + "px)";
  const cutH = narrow ? "min(" + Math.round(60 * figScale) + "vh, " + Math.round(440 * figScale) + "px)" : "min(" + 64 * scale + "vh, " + Math.round(520 * scale) + "px)";
  const frameW = narrow
    ? "clamp(" + Math.round(140 * figScale) + "px, " + Math.round(44 * figScale) + "vw, " + Math.round(250 * figScale) + "px)"
    : "clamp(180px, " + 26 * scale + "vw, " + Math.round(330 * scale) + "px)";
  const frameH = narrow ? "min(" + Math.round(64 * figScale) + "vh, " + Math.round(460 * figScale) + "px)" : "min(" + 72 * scale + "vh, " + Math.round(560 * scale) + "px)";

  const artBox: React.CSSProperties = cutout
    ? {
        width: cutW,
        height: cutH,
        backgroundImage: url ? "url('" + url + "')" : undefined,
        backgroundSize: "contain",
        backgroundPosition: "50% 100%",
        backgroundRepeat: "no-repeat",
        WebkitMaskImage: BOTTOM_FADE,
        maskImage: BOTTOM_FADE,
        filter: artFilter,
      }
    : {
        width: frameW,
        height: frameH,
        backgroundImage: url ? "url('" + url + "')" : undefined,
        backgroundSize: "cover",
        backgroundPosition: "50% 8%",
        backgroundRepeat: "no-repeat",
        WebkitMaskImage: EDGE_MASK,
        WebkitMaskComposite: "source-in",
        maskImage: EDGE_MASK,
        maskComposite: "intersect",
        filter: dimFilter,
      };

  return (
    <div style={frame}>
      {/* keyed by portrait so the swap animation replays on every change */}
      <div key={portraitKey} style={{ position: "relative", animation: actionAnimation(portraitKey, enter) }}>
        {isActive && (
          <div
            style={{
              // Anchored to the bottom (where the bust actually sits) so the
              // focus bloom centers on the character, not the empty space above.
              position: "absolute",
              left: "-10%",
              right: "-10%",
              bottom: "2%",
              height: "72%",
              zIndex: 0,
              borderRadius: "50%",
              filter: "blur(30px)",
              background: "radial-gradient(56% 54% at 50% 50%, color-mix(in oklab, " + accent + " 56%, transparent), transparent 72%)",
            }}
          />
        )}

        {url ? (
          <div style={{ position: "relative", zIndex: 1, ...artBox }} />
        ) : (
          // monogram fallback for art-less characters
          <div
            style={{
              position: "relative",
              zIndex: 1,
              width: "clamp(180px, " + 24 * scale + "vw, " + Math.round(300 * scale) + "px)",
              height: "min(" + 58 * scale + "vh, " + Math.round(460 * scale) + "px)",
              overflow: "hidden",
              borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
              background:
                "linear-gradient(to top, color-mix(in oklab, " + accent + " " + (isActive ? 28 : 11) + "%, var(--ink-850)) 0%, color-mix(in oklab, " + accent + " " + (isActive ? 7 : 2) + "%, var(--ink-900)) 40%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom,#000 60%,transparent 100%)",
              maskImage: "linear-gradient(to bottom,#000 60%,transparent 100%)",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              paddingTop: "clamp(24px,7vh,64px)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                lineHeight: 1,
                opacity: 0.48,
                fontSize: "clamp(64px,11vw,140px)",
                textShadow: "0 8px 40px rgba(0,0,0,.5)",
                color: "color-mix(in oklab, " + accent + " " + (isActive ? 62 : 35) + "%, var(--paper-50))",
              }}
            >
              {(character.name || "?").charAt(0)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
