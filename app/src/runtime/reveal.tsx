/* Text reveal: typewriter / fade / instant. Deliberate pacing is part of
 * the presentation contract — a creator sets `reveal` + `revealSpeed` and
 * never has to wire timers. Typewriter auto-disables under reduced-motion. */

import React from "react";
import { prefersReducedMotion } from "./tokens";

type RevealMode = "typewriter" | "fade" | "instant" | "rise" | undefined;

interface RevealResult {
  shown: string;
  done: boolean;
  skip: () => void;
}

function useReveal(text: string, mode: RevealMode, speed: number | undefined, dep: unknown): RevealResult {
  const reduced = prefersReducedMotion();
  const active = mode === "typewriter" && !reduced;
  const str = typeof text === "string" ? text : "";
  const [shown, setShown] = React.useState<string>(active ? "" : str);
  const [done, setDone] = React.useState<boolean>(!active);
  const timer = React.useRef<number | null>(null);
  // The latest full string, so the stable `skip` always completes to it.
  const strRef = React.useRef(str);
  strRef.current = str;

  React.useEffect(() => {
    if (!active) {
      setShown(str);
      setDone(true);
      return;
    }
    setShown("");
    setDone(false);
    let i = 0;
    const cps = Math.max(8, speed || 40);
    const id = window.setInterval(() => {
      i += 1;
      setShown(str.slice(0, i));
      if (i >= str.length) {
        window.clearInterval(id);
        setDone(true);
      }
    }, 1000 / cps);
    timer.current = id;
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [str, active, speed, dep]);

  // Stable identity so consumers can hold onto it without re-subscribing.
  const skip = React.useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    setShown(strRef.current);
    setDone(true);
  }, []);

  return { shown, done, skip };
}

export function RevealText({
  text,
  reveal,
  speed,
  dep,
  onState,
}: {
  text: string;
  reveal?: RevealMode;
  speed?: number;
  dep: unknown;
  /** Reports reveal progress up so the player can "click to complete, then
   *  advance" instead of skipping past unread text. */
  onState?: (done: boolean, skip: () => void) => void;
}) {
  const reduced = prefersReducedMotion();
  const { shown, done, skip } = useReveal(text, reveal, speed, dep);

  React.useEffect(() => {
    onState?.(done, skip);
  }, [done, skip, onState]);

  if (reveal === "rise" && !reduced) {
    // Non-dialogue (narrative/description) reveal: rises + sharpens from below.
    return (
      <span key={String(dep)} style={{ display: "inline-block", animation: "vg-text-rise var(--dur-scene) var(--ease-out) both" }}>
        {text}
      </span>
    );
  }

  if (reveal === "fade" && !reduced) {
    return (
      <span key={String(dep)} style={{ animation: "vg-fade-up var(--dur-slow) var(--ease-out) both" }}>
        {text}
      </span>
    );
  }

  if (reveal === "typewriter" && !reduced) {
    return (
      <span style={{ position: "relative", display: "inline-block", width: "100%" }}>
        {/* Sizer: the full line, hidden, reserves the final box so the panel
            doesn't grow line-by-line (and the figures anchored to it don't
            jump) as the text types in. The revealed text overlays it. */}
        <span aria-hidden="true" style={{ visibility: "hidden" }}>{text}</span>
        <span style={{ position: "absolute", inset: 0 }}>
          {shown}
          {!done && (
            <span aria-hidden="true" style={{ opacity: 0.7, animation: "vg-caret 0.9s steps(1) infinite" }}>
              ▌
            </span>
          )}
        </span>
      </span>
    );
  }

  return <span>{text}</span>;
}
