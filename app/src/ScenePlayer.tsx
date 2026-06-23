/* ScenePlayer — the engine. It walks the content graph, holds meter +
 * expression state, stages the cast, and renders each beat through whichever
 * presentation is active. The same instance plays every mode; switching the
 * Director swaps presentation live over the unchanged content + position. */

import React from "react";
import type {
  Beat,
  ChoiceBeat,
  ChoiceOption,
  DialogueBeat,
  NarrationBeat,
  Presentation,
  SceneContent,
} from "./types";
import { SceneFrame, type StageSprite } from "./SceneFrame";
import { RevealText } from "./runtime/reveal";
import { accentVar, clamp, fontVar, resolveAccent, sizeVar } from "./runtime/tokens";
import { portraitUrl } from "./runtime/portraits";
import { type Placement } from "./runtime/SpriteFigure";
import { DialogueBox } from "./components/DialogueBox";
import { ChoiceList } from "./components/ChoiceList";
import { Director } from "./components/Director";
import { TransportBar } from "./components/TransportBar";
import { CueChip, Portrait } from "./components/atoms";

const IS_TOUCH = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

/** Tracks a narrow (phone-width) viewport so layouts can compact themselves.
 *  Re-evaluates live on resize/rotate. */
function useIsNarrow(maxWidth = 640): boolean {
  const query = `(max-width: ${maxWidth}px)`;
  const [narrow, setNarrow] = React.useState(
    () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(query).matches,
  );
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia(query);
    const onChange = () => setNarrow(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return narrow;
}

/** The advance hint under a passive beat — desktop spells out the controls. */
function ContinueHint({ ended }: { ended: boolean }) {
  const label = ended ? "End of scene" : IS_TOUCH ? "Tap anywhere to continue" : "Click anywhere or press Enter to continue";
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "var(--font-ui)",
        fontSize: "var(--text-2xs)",
        letterSpacing: "var(--tracking-widest)",
        textTransform: "uppercase",
        color: "var(--text-muted)",
        animation: ended ? "none" : "vg-breathe 2.6s var(--ease-soft) infinite",
      }}
    >
      {label}
    </span>
  );
}

export function ScenePlayer({
  content,
  presentations,
  initialPresentId,
}: {
  content: SceneContent;
  presentations: Record<string, Presentation>;
  initialPresentId: string;
}) {
  const beats = React.useMemo(() => {
    const m: Record<string, Beat> = {};
    content.beats.forEach((b) => (m[b.id] = b));
    return m;
  }, [content]);

  const seedTension = content.meters?.[0]?.value ?? 0;
  const maxTension = content.meters?.[0]?.max ?? 100;

  const [presentId, setPresentId] = React.useState(initialPresentId);
  const [path, setPath] = React.useState<string[]>([content.start]);
  const [tension, setTension] = React.useState(seedTension);
  const [step, setStep] = React.useState(0);
  const [auto, setAuto] = React.useState(false);
  const [portraits, setPortraits] = React.useState<Record<string, string>>({});
  const [selections, setSelections] = React.useState<Record<string, ChoiceOption>>({});
  // The most-recent speaker on each side ("party" / "foe"). That character is
  // kept enlarged on their side until someone else from that side speaks.
  const [lastSpeaker, setLastSpeaker] = React.useState<Record<string, string>>({});
  // Snapshots of prior state so the player can step *back* a beat (J).
  type Snapshot = {
    path: string[];
    tension: number;
    portraits: Record<string, string>;
    selections: Record<string, ChoiceOption>;
    lastSpeaker: Record<string, string>;
  };
  const [history, setHistory] = React.useState<Snapshot[]>([]);

  const present = presentations[presentId] || Object.values(presentations)[0];
  const layout = present.layout || "stage";
  const narrow = useIsNarrow();
  const curId = path[path.length - 1];
  const cur = beats[curId];
  const ended = cur.type !== "choice" && cur.next == null;

  const applyMeters = (effects?: Record<string, number> | null, set?: Record<string, number> | null) =>
    setTension((t) => {
      let v = t;
      if (effects && typeof effects.tension === "number") v += effects.tension;
      if (set && typeof set.tension === "number") v = set.tension;
      return clamp(v, 0, maxTension);
    });

  const noteSpeaker = (b: Beat) => {
    if ((b.type === "dialogue" || b.type === "choice") && b.speaker) {
      const sp = content.characters[b.speaker];
      if (sp) setLastSpeaker((ls) => ({ ...ls, [sp.side]: b.speaker }));
    }
  };

  const enter = (id: string) => {
    const b = beats[id];
    if (!b) return;
    // Snapshot the current state before moving on, so Back can restore it.
    setHistory((h) => [...h, { path, tension, portraits, selections, lastSpeaker }]);
    applyMeters(null, b.set);
    setPortraits((p) => {
      const nextP = { ...p, ...(b.cast || {}) };
      if (b.type === "dialogue" && b.portrait) nextP[b.speaker] = b.portrait;
      return nextP;
    });
    noteSpeaker(b);
    setPath((p) => [...p, id]);
    setStep((s) => s + 1);
  };

  // Seed the opening beat's cast/meters once on mount.
  React.useEffect(() => {
    const first = beats[content.start];
    applyMeters(null, first.set);
    setPortraits(() => {
      const init: Record<string, string> = { ...(first.cast || {}) };
      if (first.type === "dialogue" && first.portrait) init[first.speaker] = first.portrait;
      return init;
    });
    noteSpeaker(first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tracks the current beat's text reveal. The first advance completes the
  // line (so a click mid-typewriter never skips unread text); the next moves
  // on. Beats with no typewriter report `done` immediately, so they pass
  // straight through. (A ref, so completion needs no re-render.)
  const revealRef = React.useRef<{ done: boolean; skip: () => void }>({ done: true, skip: () => {} });
  const onReveal = React.useCallback((done: boolean, skip: () => void) => {
    revealRef.current = { done, skip };
  }, []);

  const advance = () => {
    if (cur.type === "choice") return;
    if (!revealRef.current.done) {
      revealRef.current.skip();
      revealRef.current = { done: true, skip: revealRef.current.skip };
      return;
    }
    if (cur.next) enter(cur.next);
  };
  const back = () =>
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setPath(prev.path);
      setTension(prev.tension);
      setPortraits(prev.portraits);
      setSelections(prev.selections);
      setLastSpeaker(prev.lastSpeaker);
      setStep((s) => s + 1);
      return h.slice(0, -1);
    });
  const toggleAuto = () => setAuto((a) => !a);
  const choose = (_id: string, option: ChoiceOption) => {
    setSelections((s) => ({ ...s, [curId]: option }));
    applyMeters(option.effects, null);
    if (option.goto) enter(option.goto);
  };
  const reset = () => {
    const first = beats[content.start];
    setPath([content.start]);
    setTension(seedTension);
    setSelections({});
    setHistory([]);
    setLastSpeaker({});
    setPortraits(() => {
      const init: Record<string, string> = { ...(first.cast || {}) };
      if (first.type === "dialogue" && first.portrait) init[first.speaker] = first.portrait;
      return init;
    });
    noteSpeaker(first);
    applyMeters(null, first.set);
    setStep((s) => s + 1);
  };
  const onChrome = (key: string) => {
    if (key === "auto") setAuto((a) => !a);
    else if (key === "restart") reset();
  };

  // Auto-advance passive beats.
  React.useEffect(() => {
    if (!auto || ended || cur.type === "choice") return;
    const delay = present.advance?.autoDelay || 2600;
    const t = window.setTimeout(() => {
      if (cur.next) enter(cur.next);
    }, delay);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, curId, ended, presentId]);

  // Keyboard transport — J back · K auto/pause · L (or Enter/Space/→) forward.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      // If a control (a button, the Director menu) holds focus, let it handle
      // its own Enter/Space activation — otherwise the global transport would
      // fire a second time and advance twice.
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "BUTTON" || el.tagName === "A" || el.isContentEditable) && (k === "enter" || e.key === " ")) {
        return;
      }
      // Number keys pick a choice option (1 = first, 2 = second, …).
      if (cur.type === "choice") {
        const n = Number(e.key);
        if (Number.isInteger(n) && n >= 1 && n <= cur.options.length) {
          e.preventDefault();
          const opt = cur.options[n - 1];
          choose(opt.id, opt);
          return;
        }
      }
      if (k === "j" || e.key === "ArrowLeft") {
        e.preventDefault();
        back();
      } else if (k === "k") {
        e.preventDefault();
        toggleAuto();
      } else if (k === "l" || k === "enter" || e.key === " " || e.key === "ArrowRight") {
        if (cur.type === "choice") return;
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curId]);

  // Keep the prose manuscript pinned to the newest beat.
  React.useEffect(() => {
    if (layout !== "prose") return;
    const sc = document.getElementById("vg-scroll");
    if (sc) requestAnimationFrame(() => sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" }));
  }, [step, layout, presentId]);

  /* ---- stage the cast ---- */
  const narration = cur.type === "narration";
  const focus = cur.type === "dialogue" || cur.type === "choice" ? cur.speaker : null;
  const firstExpression = (id: string) => {
    const p = content.characters[id].sprite?.portraits;
    return p ? Object.keys(p)[0] : "default";
  };
  const portraitOf = (id: string) => portraits[id] || firstExpression(id);

  const sprites: StageSprite[] = React.useMemo(() => {
    const ids = Object.keys(content.characters);
    if (present.sprites?.soloSpeaker && focus) {
      const placement: Placement = { pos: { left: "50%", transform: "translateX(-50%)" }, scale: 1, depth: 0, active: true, enlarged: true };
      return [{ id: focus, character: content.characters[focus], portraitKey: portraitOf(focus), placement }];
    }
    // On a phone, the player's decision shows only the deciding character —
    // the opposing figures would crowd the prompt. She stands on top of the
    // choice dock (anchored to --vg-floor), so her portrait reads above the
    // prompt rather than behind it at the screen's edge.
    if (narrow && cur.type === "choice" && focus) {
      const placement: Placement = { pos: { left: "50%", transform: "translateX(-50%)", bottom: "var(--vg-floor, 200px)" }, scale: 1, depth: 0, active: true, enlarged: true };
      return [{ id: focus, character: content.characters[focus], portraitKey: portraitOf(focus), placement }];
    }
    const party = ids.filter((id) => content.characters[id].side === "party");
    const foe = ids.filter((id) => content.characters[id].side === "foe");
    // On the stage, lift the figures off the floor so the bottom dialogue
    // dock doesn't cover the busts; back-cluster figures rise a touch more.
    const isStage = (present.layout || "stage") === "stage";
    // Edge inset and spread: the front speakers (Riven / Sereth) sit well in
    // toward the altar, the supporting cast fans outward behind them.
    const EDGE_INSET = narrow ? 4 : 9;
    const SPREAD = 8;
    // Figures plant their feet on the top of the dialogue box: SceneFrame
    // measures the dock and exposes it as `--vg-floor`; deeper figures stand a
    // touch higher. Falls back to a sensible default before measurement.
    const floorAt = (effDepth: number) => (isStage ? `calc(var(--vg-floor, 200px) + ${effDepth * 14}px)` : "0px");
    const make = (cluster: string[], edge: "left" | "right"): StageSprite[] => {
      // On phones the stage can't hold two full clusters without the busts
      // overlapping, so each side collapses to a single lead figure — the
      // (last) speaker if there is one, otherwise the front of the cluster.
      let list = cluster;
      if (narrow) {
        const lead = cluster.find((id) => lastSpeaker[content.characters[id].side] === id || focus === id) ?? cluster[0];
        list = lead ? [lead] : [];
      }
      return list.map((id, i) => {
        const isEnlarged = lastSpeaker[content.characters[id].side] === id || focus === id;
        // An enlarged figure presents at the front-row size + height regardless
        // of where it sits in the cluster, so a back-row speaker (Pell) reads as
        // crisply and cleanly as the front one (Riven).
        const scale = isEnlarged ? 1 : 1 - i * (edge === "right" ? 0.15 : 0.13);
        const effDepth = isEnlarged ? 0 : i;
        const placement: Placement = {
          pos: { [edge]: `${EDGE_INSET + i * SPREAD}%`, bottom: floorAt(effDepth) },
          scale,
          depth: effDepth,
          active: focus === id,
          enlarged: isEnlarged,
        };
        return { id, character: content.characters[id], portraitKey: portraitOf(id), placement };
      });
    };
    return [...make(party, "left"), ...make(foe, "right")];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content, present, curId, portraits, focus, lastSpeaker, narrow]);

  const dock =
    layout === "prose"
      ? renderProse({ content, present, beats, path, selections, choose, ended, narrow })
      : renderBeat({ content, present, cur, step, advance, choose, ended, layout, portraitOf, onReveal });

  // Announce each beat to assistive tech — the visual reveal is decorative, so
  // the live region carries the full line (speaker + text, or the prompt and
  // its options) the moment the beat changes.
  const liveText = React.useMemo(() => {
    if (cur.type === "dialogue") return `${content.characters[cur.speaker]?.name ?? ""}: ${cur.text}`;
    if (cur.type === "narration") return cur.text;
    if (cur.type === "choice") return `${cur.prompt} Options: ${cur.options.map((o, i) => `${i + 1}. ${o.label}`).join("; ")}`;
    return "";
  }, [cur, content]);

  return (
    <>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveText}
      </div>
      <SceneFrame
      present={present}
      content={content}
      sprites={sprites}
      narration={narration}
      tension={tension}
      narrow={narrow}
      auto={auto}
      onChrome={onChrome}
      onStageAdvance={cur.type !== "choice" && !ended ? advance : undefined}
      director={<Director presentations={presentations} activeId={presentId} onPick={setPresentId} />}
      transport={
        <TransportBar
          auto={auto}
          canBack={history.length > 0}
          canForward={cur.type !== "choice" && cur.next != null}
          onBack={back}
          onToggleAuto={toggleAuto}
          onForward={advance}
        />
      }
      >
        {dock}
      </SceneFrame>
    </>
  );
}

/* ---------- spotlight helpers ---------- */

/* The lit head of the spotlight column: the speaker's portrait, large and
 * centered in the overhead pool, with their name as an overline beneath. Shared
 * by spoken lines and by choices (where the speaker is the one deciding). */
function SpotlightHead({ ch, accent, portrait }: { ch: SceneContent["characters"][string]; accent: string; portrait?: string }) {
  return (
    <>
      <Portrait
        cellBg={proseCell(ch, portrait)}
        name={ch.name}
        accent={accent}
        active
        size={240}
        shape="circle"
        style={{ width: "clamp(160px, 26vh, 280px)", height: "clamp(160px, 26vh, 280px)", animation: "vg-portrait-in var(--dur-base) var(--ease-out) both" }}
      />
      <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: accent, fontWeight: 700 }}>{ch.name}</span>
    </>
  );
}

/* The silent guards at the edge of the light. The scene's `silent` characters
 * (the thugs) sit as a small, dimmed portrait row beneath the speaker — present
 * in the room without ever taking a line — and surface their stage-direction
 * when the current beat reacts them. */
function SpotlightGuards({ content, react }: { content: SceneContent; react?: Record<string, string> }) {
  const guards = Object.entries(content.characters).filter(([, c]) => c.silent);
  if (guards.length === 0) return null;
  return (
    <div style={{ display: "flex", gap: "var(--space-6)", justifyContent: "center", flexWrap: "wrap" }}>
      {guards.map(([id, ch]) => {
        const label = react?.[id];
        return (
          <span key={id} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)", maxWidth: 210 }}>
            <Portrait cellBg={proseCell(ch)} name={ch.name} accent={accentVar(ch.accent)} active={false} size={120} shape="circle" style={{ opacity: 1, filter: "none", animation: "vg-portrait-in var(--dur-base) var(--ease-out) both" }} />
            {label && (
              <em style={{ fontFamily: "var(--font-narrative)", fontStyle: "italic", fontSize: "var(--text-base)", lineHeight: "var(--leading-snug)", color: "var(--text-muted)", textAlign: "center" }}>{label}</em>
            )}
          </span>
        );
      })}
    </div>
  );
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
  portraitOf,
  onReveal,
}: {
  content: SceneContent;
  present: Presentation;
  cur: Beat;
  step: number;
  advance: () => void;
  choose: (id: string, opt: ChoiceOption) => void;
  ended: boolean;
  layout: string;
  portraitOf: (id: string) => string;
  onReveal: (done: boolean, skip: () => void) => void;
}) {
  const rev = present.dialogue || {};
  const transition = present.transition || {};
  const wrap = (node: React.ReactNode) => (
    <div key={step} style={{ animation: transition.type === "fade" ? "vg-fade-up var(--dur-slow) var(--ease-out) both" : "none" }}>
      {node}
    </div>
  );

  if (cur.type === "narration") {
    const nar = present.narration || {};
    const big = nar.treatment === "fullscreen";
    const isSpotlight = layout === "spotlight";
    const beat = cur as NarrationBeat;
    return wrap(
      // In spotlight the centered field owns the click (so no onClick here, or
      // it advances twice); other layouts advance from the narration itself.
      <div onClick={isSpotlight ? undefined : advance} style={{ cursor: isSpotlight ? "default" : "pointer", display: "flex", justifyContent: "center", padding: big ? "0 0 8vh" : "var(--space-5) var(--space-4)", minHeight: big ? "60vh" : "auto", alignItems: big ? "center" : "flex-end" }}>
        <div style={{ maxWidth: "var(--dialogue-max)", textAlign: "center" }}>
          <p
            style={{
              margin: 0,
              fontFamily: fontVar(nar.font),
              fontStyle: big ? "normal" : "italic",
              fontSize: big ? sizeVar(nar.size || "xl") : sizeVar(nar.size || "base"),
              lineHeight: "var(--leading-relaxed)",
              color: big ? "var(--text-primary)" : "var(--text-narrative)",
              textWrap: "pretty" as React.CSSProperties["textWrap"],
            }}
          >
            <RevealText text={beat.text} reveal={nar.reveal || "rise"} dep={step} onState={onReveal} />
          </p>
          {/* The thugs stand guard while the scene is described — present only
              during narration, and not on the opening beat (they enter once the
              scene is set), then they fall away when a speaker is lit. */}
          {isSpotlight && cur.id !== content.start && (
            <div style={{ marginTop: "var(--space-6)" }}>
              <SpotlightGuards content={content} react={beat.react} />
            </div>
          )}
          <div style={{ marginTop: "var(--space-5)" }}>
            <ContinueHint ended={ended} />
          </div>
        </div>
      </div>,
    );
  }

  if (cur.type === "choice") {
    const beat = cur as ChoiceBeat;
    if (layout === "spotlight") {
      // The decision lives below the deciding character's portrait so the lit
      // column never reads as empty when the line gives way to options. The
      // portrait holds the expression they last spoke with, not a reset idle.
      const ch = content.characters[beat.speaker];
      const accent = resolveAccent(ch, present);
      return wrap(
        <div style={{ maxWidth: "min(900px,92vw)", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", gap: "var(--space-5)", alignItems: "center" }}>
          <SpotlightHead ch={ch} accent={accent} portrait={portraitOf(beat.speaker)} />
          <p style={{ margin: 0, fontFamily: "var(--font-narrative)", fontStyle: "italic", fontSize: "var(--text-lg)", lineHeight: "var(--leading-snug)", color: "var(--text-secondary)" }}>{beat.prompt}</p>
          <div style={{ width: "min(520px, 92vw)" }}>
            <ChoiceList choices={beat.options} onSelect={choose} />
          </div>
        </div>,
      );
    }
    return wrap(
      <div style={{ width: "100%", maxWidth: "var(--dialogue-max)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
        <p
          style={{
            margin: 0,
            padding: "var(--space-3) var(--space-4)",
            borderLeft: "var(--border-thick) solid var(--border-accent)",
            borderRadius: "var(--radius-md)",
            // A dark scrim so the prompt holds its own against the portrait
            // standing behind it rather than blending into the figure.
            background: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(2px)",
            fontFamily: "var(--font-narrative)",
            fontStyle: "italic",
            fontSize: "var(--text-lg)",
            lineHeight: "var(--leading-snug)",
            color: "var(--text-secondary)",
          }}
        >
          {beat.prompt}
        </p>
        <ChoiceList choices={beat.options} onSelect={choose} />
      </div>,
    );
  }

  // dialogue
  const beat = cur as DialogueBeat;
  const ch = content.characters[beat.speaker];
  const accent = resolveAccent(ch, present);
  // The dialogue panel leans toward the speaker's side of the stage: the
  // party (left) reads from the left, the cultists (right) from the right.
  const align = ch.side === "foe" ? "right" : "left";
  const cuesHidden = present.cues?.display === "hidden";
  const cues = cuesHidden ? [] : beat.cues || [];
  const textNode = <RevealText text={beat.text} reveal={rev.reveal} speed={rev.revealSpeed} dep={step} onState={onReveal} />;

  if (layout === "spotlight") {
    // Advance is owned by the centered field in SceneFrame, so this column
    // carries no click of its own (it would advance twice). Portrait sits
    // above the name and line, lit by the overhead pool.
    return wrap(
      <div style={{ maxWidth: "min(900px,92vw)", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", gap: "var(--space-5)", alignItems: "center" }}>
        <SpotlightHead ch={ch} accent={accent} portrait={beat.portrait} />
        <p style={{ margin: 0, fontFamily: fontVar(rev.font), fontWeight: 600, fontSize: sizeVar(rev.size || "2xl"), lineHeight: "var(--leading-tight)", color: "var(--text-primary)", textWrap: "balance" as React.CSSProperties["textWrap"], textShadow: "0 4px 30px rgba(0,0,0,0.6)" }}>
          {textNode}
        </p>
        {cues.length > 0 && (
          <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", justifyContent: "center" }}>
            {cues.map((c, i) => (
              <CueChip key={i} label={c.label} kind={c.kind} strong />
            ))}
          </div>
        )}
      </div>,
    );
  }

  // stage / classic
  return wrap(<DialogueBox speaker={ch.name} title={ch.title} accent={accent} align={align} size={sizeVar(rev.size)} cues={cues} text={textNode} onAdvance={advance} />);
}

/* ---------- prose helpers ---------- */

/** The default desktop portrait size in the manuscript (compacts on phones). */
const PROSE_PORTRAIT = 92;

/** Resolve a character's portrait into a background cell for <Portrait>. */
function proseCell(ch: SceneContent["characters"][string], expr?: string): React.CSSProperties | null {
  const sheet = ch.sprite?.portraits;
  if (!sheet) return null;
  const url = portraitUrl(sheet[expr || ""] || sheet[Object.keys(sheet)[0]]);
  return url ? { backgroundImage: `url('${url}')`, backgroundSize: "cover", backgroundPosition: "50% 14%" } : null;
}

/* A present-but-silent character's reaction: their portrait stays visible with
 * the stage-direction beside it, so the thugs read as bodies in the room even
 * when they never take a line. Always centered on the manuscript column,
 * independent of who is speaking. */
function ProseReactions({ content, react }: { content: SceneContent; react?: Record<string, string> }) {
  const entries = Object.entries(react || {});
  if (entries.length === 0) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3) var(--space-5)", margin: "var(--space-3) 0 0", justifyContent: "center" }}>
      {entries.map(([cid, label]) => {
        const ch = content.characters[cid];
        if (!ch) return null;
        return (
          <span key={cid} style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)", maxWidth: "100%" }}>
            <Portrait cellBg={proseCell(ch)} name={ch.name} accent={accentVar(ch.accent)} active={false} size={52} shape="circle" style={{ animation: "vg-portrait-in var(--dur-base) var(--ease-out) both" }} />
            <em style={{ fontFamily: "var(--font-narrative)", fontStyle: "italic", fontSize: "var(--text-sm)", lineHeight: "var(--leading-snug)", color: "var(--text-muted)", textAlign: "left" }}>
              <span style={{ color: "color-mix(in oklab, " + accentVar(ch.accent) + " 70%, var(--text-muted))" }}>{ch.name}</span> {label}
            </em>
          </span>
        );
      })}
    </div>
  );
}

/* A single prose choice. Self-contained so it can own its hover state — the
 * row lifts, tints toward the accent and grows a left rule on hover, with no
 * tone ever recoloring the text itself. */
function ProseChoice({ index, option, onSelect }: { index: number; option: ChoiceOption; onSelect: (id: string, opt: ChoiceOption) => void }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => onSelect(option.id, option)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        textAlign: "left",
        display: "flex",
        gap: 12,
        alignItems: "baseline",
        padding: "12px 14px",
        margin: "0 -14px",
        background: hover ? "color-mix(in oklab, var(--accent) 12%, transparent)" : "transparent",
        border: "none",
        borderLeft: "var(--border-thick) solid " + (hover ? "var(--accent)" : "transparent"),
        borderRadius: "var(--radius-md)",
        cursor: "pointer",
        fontFamily: "var(--font-narrative)",
        fontSize: "var(--text-lg)",
        color: hover ? "var(--text-primary)" : "var(--text-secondary)",
        transform: hover ? "translateX(4px)" : "none",
        transition: "background var(--dur-fast) var(--ease-soft), color var(--dur-fast), transform var(--dur-fast) var(--ease-soft), border-color var(--dur-fast)",
      }}
    >
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: hover ? "var(--accent)" : "var(--text-muted)", transition: "color var(--dur-fast)" }}>{index + 1}</span>
      <span>{option.label}</span>
    </button>
  );
}

/* ---------- prose layout: accumulating manuscript ---------- */
function renderProse({
  content,
  present,
  beats,
  path,
  selections,
  choose,
  ended,
  narrow,
}: {
  content: SceneContent;
  present: Presentation;
  beats: Record<string, Beat>;
  path: string[];
  selections: Record<string, ChoiceOption>;
  choose: (id: string, opt: ChoiceOption) => void;
  ended: boolean;
  narrow: boolean;
}) {
  // On phones the portrait + its gutter shrink so the text column keeps a
  // readable measure instead of being squeezed against the margin.
  const portraitPx = narrow ? 56 : PROSE_PORTRAIT;
  const gutter = portraitPx + 12;
  const dialogueSize = sizeVar(present.dialogue?.size || "lg");
  const narrationSize = sizeVar(present.narration?.size || "base");
  // Each beat animates in on mount (vg-beat-enter); since React keeps prior
  // beats mounted by their stable key, only the freshly-appended beat plays
  // the entrance — exactly the "a new line arrives" feel we want.
  const enterAnim = "vg-beat-enter var(--dur-slow) var(--ease-out) both";
  const items = path.map((id) => {
    const b = beats[id];

    if (b.type === "narration") {
      // Narration is set apart from the dialogue: centered, narrower, and given
      // generous vertical air so the scene-setting prose reads as a beat of its
      // own rather than blending into the spoken lines around it.
      return (
        <div key={id} style={{ margin: "var(--space-7) 0", animation: enterAnim }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-4)" }}>
            <span style={{ width: 48, height: 1, background: "var(--border-accent)", opacity: 0.5 }} />
          </div>
          <p style={{ margin: "0 auto", maxWidth: "46ch", textAlign: "center", fontFamily: "var(--font-narrative)", fontStyle: "italic", fontSize: narrationSize, lineHeight: "var(--leading-relaxed)", letterSpacing: "0.01em", color: "var(--text-narrative)", textWrap: "pretty" as React.CSSProperties["textWrap"] }}>
            <RevealText text={b.text} reveal="instant" dep={id} />
          </p>
          <ProseReactions content={content} react={b.react} />
        </div>
      );
    }

    if (b.type === "dialogue") {
      const ch = content.characters[b.speaker];
      const accent = accentVar(ch.accent);
      // Foes (Sereth, the cultists) answer from the right: the portrait and the
      // line mirror to that side so the two camps read as facing one another.
      const foe = ch.side === "foe";
      // Stage-direction lead-in ("whispers, draws her blade") sits *before* the
      // spoken line, the way a script slugs an action ahead of the dialogue.
      const cues = (b.cues || []).map((c) => c.label).join(", ");
      return (
        // The reactions sit as a full-width sibling below the speaker row (not
        // inside the text column, which is offset by the portrait) so they
        // centre on the manuscript rather than drifting toward the speaker.
        <div key={id} style={{ margin: "0 0 var(--space-5)", animation: enterAnim }}>
          <div style={{ display: "flex", flexDirection: foe ? "row-reverse" : "row", gap: "var(--space-3)", alignItems: "flex-start" }}>
            <Portrait cellBg={proseCell(ch, b.portrait)} name={ch.name} accent={accent} size={portraitPx} shape="circle" style={{ animation: "vg-portrait-in var(--dur-base) var(--ease-out) both" }} />
            <div style={{ flex: 1, minWidth: 0, textAlign: foe ? "right" : "left" }}>
              <span style={{ display: "block", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "var(--text-md)", color: accent, lineHeight: 1.2 }}>{ch.name}</span>
              {cues && (
                <span style={{ display: "block", margin: "2px 0 4px", fontFamily: "var(--font-narrative)", fontStyle: "italic", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{cues} —</span>
              )}
              <p style={{ margin: 0, fontFamily: "var(--font-narrative)", fontSize: dialogueSize, lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)", textWrap: "pretty" as React.CSSProperties["textWrap"] }}>
                <RevealText text={b.text} reveal="instant" dep={id} />
              </p>
            </div>
          </div>
          <ProseReactions content={content} react={b.react} />
        </div>
      );
    }

    // choice — once made, recorded as the player's *decision*, not a spoken
    // line: a compact marker (no nameplate) so it never reads as the hero
    // saying the same words twice when the next beat voices the line.
    const sel = selections[id];
    if (sel) {
      const ch = content.characters[content.player];
      return (
        <div key={id} style={{ display: "flex", gap: "var(--space-2)", margin: "0 0 var(--space-5)", paddingLeft: gutter, alignItems: "baseline", animation: enterAnim }}>
          <span style={{ flex: "0 0 auto", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: accentVar(ch.accent) }}>❯</span>
          <p style={{ margin: 0, flex: 1, fontFamily: "var(--font-narrative)", fontStyle: "italic", fontSize: "var(--text-sm)", lineHeight: "var(--leading-snug)", color: "var(--text-muted)" }}>
            {sel.label}
          </p>
        </div>
      );
    }
    return (
      <div key={id} style={{ margin: "var(--space-4) 0 var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-1)", animation: enterAnim }}>
        <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 700, marginBottom: "var(--space-2)", paddingLeft: 14 }}>{b.prompt}</span>
        {b.options.map((o, i) => (
          <ProseChoice key={o.id} index={i} option={o} onSelect={choose} />
        ))}
      </div>
    );
  });

  const curBeat = beats[path[path.length - 1]];
  const showContinue = curBeat.type !== "choice";

  return (
    <div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--text-primary)", marginBottom: "var(--space-2)" }}>{content.title}</div>
      <div style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 700, marginBottom: "var(--space-6)" }}>{content.act}</div>
      {items}
      {showContinue && (
        // The whole manuscript surface advances (wired in SceneFrame), so this
        // is just the hint — no click handler of its own, or it would advance
        // twice. It breathes gently while live; at the end it sits still with
        // room beneath so "End of scene" isn't crowded against the edge.
        <div style={{ paddingTop: "var(--space-6)", paddingBottom: ended ? "var(--space-9)" : "20px", textAlign: "center" }}>
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "var(--text-2xs)",
              letterSpacing: "var(--tracking-widest)",
              textTransform: "uppercase",
              color: ended ? "var(--text-muted)" : "var(--accent)",
              fontWeight: 700,
              display: "inline-block",
              animation: ended ? "none" : "vg-breathe 2.6s var(--ease-soft) infinite",
            }}
          >
            {ended ? "✦ End of scene ✦" : IS_TOUCH ? "Tap anywhere to continue" : "Click anywhere or press Enter to continue"}
          </span>
        </div>
      )}
    </div>
  );
}
