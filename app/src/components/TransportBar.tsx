/* TransportBar — the player's scene transport, docked bottom-center.
 * Back a beat (J), auto-play / pause (K), forward a beat (L). Enter also
 * advances. Mirrors the keyboard controls so mouse and keyboard agree. */

import React from "react";
import { IconButton } from "./atoms";
import { Tooltip } from "./Tooltip";

function VIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const Icons = {
  back: (
    <VIcon>
      <polygon points="19 20 9 12 19 4" />
      <line x1="5" y1="19" x2="5" y2="5" />
    </VIcon>
  ),
  play: (
    <VIcon>
      <polygon points="6 3 20 12 6 21 6 3" />
    </VIcon>
  ),
  pause: (
    <VIcon>
      <line x1="8" y1="4" x2="8" y2="20" />
      <line x1="16" y1="4" x2="16" y2="20" />
    </VIcon>
  ),
  forward: (
    <VIcon>
      <polygon points="5 4 15 12 5 20" />
      <line x1="19" y1="5" x2="19" y2="19" />
    </VIcon>
  ),
};

export function TransportBar({
  auto,
  canBack,
  canForward,
  onBack,
  onToggleAuto,
  onForward,
}: {
  auto: boolean;
  canBack: boolean;
  canForward: boolean;
  onBack: () => void;
  onToggleAuto: () => void;
  onForward: () => void;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: 6,
        background: "var(--surface-overlay)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "var(--border-hair) solid var(--border-subtle)",
        borderRadius: "var(--radius-pill)",
        boxShadow: "var(--shadow-pop)",
      }}
    >
      <Tooltip label="Back" keyHint="J">
        <IconButton label="Back a beat" variant="bare" disabled={!canBack} onClick={onBack}>
          {Icons.back}
        </IconButton>
      </Tooltip>
      <Tooltip label={auto ? "Pause" : "Auto-play"} keyHint="K">
        <IconButton label={auto ? "Pause auto-play" : "Auto-play"} variant="bare" active={auto} onClick={onToggleAuto}>
          {auto ? Icons.pause : Icons.play}
        </IconButton>
      </Tooltip>
      <Tooltip label="Forward" keyHint="L">
        <IconButton label="Forward a beat" variant="bare" disabled={!canForward} onClick={onForward}>
          {Icons.forward}
        </IconButton>
      </Tooltip>
    </div>
  );
}
