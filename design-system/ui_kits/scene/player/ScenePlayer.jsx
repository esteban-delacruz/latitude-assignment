/* ScenePlayer — the engine. Walks the content graph, holds meter state,
 * and renders each beat through whichever presentation is active. The
 * Director control swaps presentation live over the SAME content. */

function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

function Director({ presentations, activeId, onPick }) {
  const [open, setOpen] = React.useState(false);
  const active = presentations[activeId];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <button type="button" onClick={() => setOpen((o) => !o)}
        style={{
          display: "inline-flex", alignItems: "center", gap: 8, height: 36, padding: "0 14px",
          background: "var(--surface-overlay)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
          border: "var(--border-thin) solid var(--border-accent)", borderRadius: "var(--radius-pill)",
          color: "var(--text-secondary)", fontFamily: "var(--font-ui)", fontSize: "var(--text-xs)", fontWeight: 700,
          letterSpacing: "var(--tracking-wide)", cursor: "pointer", boxShadow: "var(--shadow-pop)"
        }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", boxShadow: "var(--glow-amber)" }} />
        <span style={{ color: "var(--text-muted)" }}>DIRECTOR</span>
        <span style={{ color: "var(--accent)" }}>{active.name}</span>
        <span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform var(--dur-fast)" }}>▾</span>
      </button>
      {open && (
        <div style={{
          width: 264, padding: 6, display: "flex", flexDirection: "column", gap: 4,
          background: "var(--surface-overlay)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
          border: "var(--border-hair) solid var(--border-subtle)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-panel)"
        }}>
          <div style={{ padding: "6px 8px 8px", fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 700 }}>
            Presentation
          </div>
          {Object.values(presentations).map((p) => {
            const on = p.id === activeId;
            return (
              <button key={p.id} type="button" onClick={() => { onPick(p.id); setOpen(false); }}
                style={{
                  textAlign: "left", padding: "8px 10px", borderRadius: "var(--radius-sm)", cursor: "pointer",
                  background: on ? "var(--accent-soft)" : "transparent",
                  border: "var(--border-hair) solid " + (on ? "var(--border-accent)" : "transparent"),
                  color: "var(--text-primary)", display: "flex", flexDirection: "column", gap: 3
                }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-base)", fontWeight: 600, color: on ? "var(--accent)" : "var(--text-primary)" }}>{p.name}</span>
                <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", lineHeight: 1.45, color: "var(--text-muted)" }}>{p.blurb}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ScenePlayer({ content, presentations }) {
  const DS = window.VignetteDesignSystem_e4f6d8;
  const { DialogueBox, NarrativeText, ChoiceList, Portrait, Button, CueChip } = DS;
  const { RevealText, resolveAccent, accentVar, fontVar, sizeVar } = window.VG;

  const beats = React.useMemo(() => {
    const m = {}; content.beats.forEach((b) => { m[b.id] = b; }); return m;
  }, [content]);
  const seedTension = (content.meters && content.meters[0] && content.meters[0].value) || 0;
  const maxTension = (content.meters && content.meters[0] && content.meters[0].max) || 100;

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
  const ended = cur.type !== "choice" && (cur.next == null);

  const applyMeters = (effects, set) => setTension((t) => {
    let v = t;
    if (effects && typeof effects.tension === "number") v += effects.tension;
    if (set && typeof set.tension === "number") v = set.tension;
    return clamp(v, 0, maxTension);
  });

  const enter = (id) => {
    const b = beats[id];
    if (!b) return;
    applyMeters(null, b.set);
    if (b.type === "dialogue" && b.portrait) setPortraits((p) => ({ ...p, [b.speaker]: b.portrait }));
    setPath((p) => [...p, id]);
    setStep((s) => s + 1);
  };

  const advance = () => {
    if (cur.type === "choice") return;
    if (cur.next) enter(cur.next);
  };
  const choose = (id, option) => {
    setSelections((s) => ({ ...s, [curId]: option }));
    applyMeters(option.effects, null);
    if (option.goto) enter(option.goto);
  };
  const reset = () => {
    setPath([content.start]); setTension(seedTension); setStep((s) => s + 1);
    setPortraits({}); setSelections({});
  };
  const onChrome = (key) => { if (key === "auto") setAuto((a) => !a); else if (key === "restart") reset(); };

  // Auto-advance passive beats.
  React.useEffect(() => {
    if (!auto || ended) return;
    if (cur.type === "choice") return;
    const delay = (present.advance && present.advance.autoDelay) || 2600;
    const t = setTimeout(() => { if (cur.next) enter(cur.next); }, delay);
    return () => clearTimeout(t);
  }, [auto, curId, ended, present]);

  // Keep prose manuscript scrolled to newest.
  React.useEffect(() => {
    if (layout !== "prose") return;
    const sc = document.getElementById("vg-scroll");
    if (sc) requestAnimationFrame(() => sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" }));
  }, [step, layout, presentId]);

  // ---- on-stage sprite set ----
  const charKeys = Object.keys(content.characters);
  const focus = (cur.type === "dialogue" || cur.type === "choice") ? cur.speaker : null;
  const portraitOf = (k) => portraits[k] || "default";
  let sprites = [];
  if (layout === "spotlight") {
    if (focus) sprites = [{ id: focus, character: content.characters[focus], portraitKey: portraitOf(focus), side: "center", active: true }];
  } else {
    sprites = charKeys.map((k, i) => ({
      id: k, character: content.characters[k], portraitKey: portraitOf(k),
      side: k === content.player ? "left" : "right", active: focus === k,
    }));
  }

  const dock = layout === "prose"
    ? renderProse({ content, present, beats, path, selections, choose, advance, ended, DS, VG: window.VG })
    : renderBeat({ content, present, cur, step, advance, choose, ended, layout, DS, VG: window.VG });

  return (
    <window.SceneFrame
      present={present} content={content} sprites={sprites} tension={tension} auto={auto}
      onChrome={onChrome}
      director={<Director presentations={presentations} activeId={presentId} onPick={setPresentId} />}
    >
      {dock}
    </window.SceneFrame>
  );
}

/* ---------- beat layouts: stage + spotlight ---------- */
function renderBeat({ content, present, cur, step, advance, choose, ended, layout, DS, VG }) {
  const { DialogueBox, NarrativeText, ChoiceList, CueChip } = DS;
  const { RevealText, accentVar, fontVar, sizeVar } = VG;
  const ch = cur.speaker ? content.characters[cur.speaker] : null;
  const accent = VG.resolveAccent(ch, present);
  const rev = present.dialogue || {};
  const transition = present.transition || {};
  const wrap = (node) => (
    <div key={step} style={{ animation: transition.type === "fade" ? "vg-fade-up var(--dur-slow) var(--ease-out) both" : "none" }}>{node}</div>
  );

  if (cur.type === "narration") {
    const nar = present.narration || {};
    const big = nar.treatment === "fullscreen";
    return wrap(
      <div onClick={advance} style={{ cursor: "pointer", display: "flex", justifyContent: "center", padding: big ? "0 0 8vh" : "var(--space-5) var(--space-4)", minHeight: big ? "60vh" : "auto", alignItems: big ? "center" : "flex-end" }}>
        <div style={{ maxWidth: "var(--dialogue-max)", textAlign: "center" }}>
          <p style={{ margin: 0, fontFamily: fontVar(nar.font), fontStyle: big ? "normal" : "italic", fontSize: big ? sizeVar(nar.size || "xl") : sizeVar(nar.size || "base"), lineHeight: "var(--leading-relaxed)", color: big ? "var(--text-primary)" : "var(--text-narrative)", textWrap: "pretty" }}>
            <RevealText text={cur.text} reveal={rev.reveal} speed={rev.revealSpeed} dep={step} />
          </p>
          <div style={{ marginTop: "var(--space-4)" }}>
            <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)" }}>
              {ended ? "End of scene" : "Tap to continue"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (cur.type === "choice") {
    return wrap(
      <div style={{ width: "100%", maxWidth: "var(--dialogue-max)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <NarrativeText variant="aside">{cur.prompt}</NarrativeText>
        <ChoiceList choices={cur.options} onSelect={(id, opt) => choose(id, opt)} />
      </div>
    );
  }

  // dialogue
  const align = cur.speaker === content.player ? "right" : "left";
  const textNode = <RevealText text={cur.text} reveal={rev.reveal} speed={rev.revealSpeed} dep={step} />;

  if (layout === "spotlight") {
    const cues = cur.cues || [];
    return wrap(
      <div onClick={advance} style={{ cursor: "pointer", maxWidth: "min(900px,92vw)", margin: "0 auto", textAlign: "center", paddingBottom: "2vh", display: "flex", flexDirection: "column", gap: "var(--space-4)", alignItems: "center" }}>
        <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: accent, fontWeight: 700 }}>{ch.name}</span>
        <p style={{ margin: 0, fontFamily: fontVar(rev.font), fontWeight: 600, fontSize: sizeVar(rev.size || "2xl"), lineHeight: "var(--leading-tight)", color: "var(--text-primary)", textWrap: "balance", textShadow: "0 4px 30px rgba(0,0,0,0.6)" }}>{textNode}</p>
        {cues.length > 0 && (
          <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", justifyContent: "center" }}>
            {cues.map((c, i) => <CueChip key={i} label={c.label} kind={c.kind} strong />)}
          </div>
        )}
      </div>
    );
  }

  // stage / visual-novel
  return wrap(
    <DialogueBox
      speaker={ch.name} title={ch.title} accent={accent} align={align}
      showPortrait={false} cues={cur.cues || []} text={textNode} onAdvance={advance}
    />
  );
}

/* ---------- prose layout: accumulating manuscript ---------- */
function renderProse({ content, present, beats, path, selections, choose, advance, ended, DS, VG }) {
  const { NarrativeText, Portrait } = DS;
  const { RevealText } = VG;
  const rev = present.dialogue || {};

  const items = path.map((id, idx) => {
    const b = beats[id];
    const last = idx === path.length - 1;
    if (b.type === "narration") {
      return (
        <p key={id} style={{ margin: "0 0 var(--space-5)", fontFamily: "var(--font-narrative)", fontStyle: "italic", fontSize: "var(--text-base)", lineHeight: "var(--leading-relaxed)", color: "var(--text-narrative)", textWrap: "pretty" }}>
          <RevealText text={b.text} reveal={last ? "fade" : "instant"} dep={id} />
        </p>
      );
    }
    if (b.type === "dialogue") {
      const ch = content.characters[b.speaker];
      const accent = VG.accentVar(ch.accent);
      const art = ch.portraits && ch.portraits[b.portrait];
      const cues = (b.cues || []).map((c) => c.label).join(", ");
      return (
        <div key={id} style={{ display: "flex", gap: "var(--space-3)", margin: "0 0 var(--space-5)", alignItems: "flex-start" }}>
          {art ? <Portrait src={art} name={ch.name} accent={accent} size={40} shape="circle" /> : <span style={{ width: 40 }} />}
          <p style={{ margin: 0, flex: 1, fontFamily: "var(--font-narrative)", fontSize: sizeVar18(), lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)", textWrap: "pretty" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: accent, marginRight: 8 }}>{ch.name}</span>
            <RevealText text={b.text} reveal={last ? "fade" : "instant"} dep={id} />
            {cues && <em style={{ display: "block", marginTop: 4, fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>— {cues} —</em>}
          </p>
        </div>
      );
    }
    if (b.type === "choice") {
      const sel = selections[id];
      if (sel) {
        const ch = content.characters[content.player];
        return (
          <div key={id} style={{ display: "flex", gap: "var(--space-3)", margin: "0 0 var(--space-5)" }}>
            <span style={{ width: 40 }} />
            <p style={{ margin: 0, flex: 1, fontFamily: "var(--font-narrative)", fontSize: sizeVar18(), lineHeight: "var(--leading-relaxed)", color: "var(--text-secondary)" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--speaker-azure)", marginRight: 8 }}>{ch.name}</span>
              {sel.label}
            </p>
          </div>
        );
      }
      return (
        <div key={id} style={{ margin: "var(--space-4) 0 var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
          <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 700, marginBottom: 4 }}>{b.prompt}</span>
          {b.options.map((o, i) => (
            <button key={o.id} type="button" onClick={() => choose(o.id, o)}
              style={{
                textAlign: "left", padding: "10px 0", background: "none", border: "none", borderBottom: "var(--border-hair) solid var(--border-subtle)", cursor: "pointer",
                fontFamily: "var(--font-narrative)", fontSize: "var(--text-lg)", color: o.tone === "risk" ? "var(--action)" : "var(--text-secondary)", display: "flex", gap: 12
              }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{i + 1}</span>
              <span>{o.label}</span>
            </button>
          ))}
        </div>
      );
    }
    return null;
  });

  const curBeat = beats[path[path.length - 1]];
  const showContinue = curBeat.type !== "choice";

  return (
    <div id="vg-manuscript">
      <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--text-primary)", marginBottom: "var(--space-2)" }}>{content.title}</div>
      <div style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 700, marginBottom: "var(--space-6)" }}>{content.act}</div>
      {items}
      {showContinue && (
        <div onClick={advance} style={{ cursor: "pointer", paddingTop: "var(--space-2)" }}>
          <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-2xs)", letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: ended ? "var(--text-muted)" : "var(--accent)", fontWeight: 700 }}>
            {ended ? "✦ End of scene" : "Continue ▾"}
          </span>
        </div>
      )}
    </div>
  );
}

function sizeVar18() { return "var(--text-lg)"; }

window.ScenePlayer = ScenePlayer;
