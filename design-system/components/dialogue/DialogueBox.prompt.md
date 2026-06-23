**DialogueBox** — the hero scene surface; a translucent panel over scene art with portrait, name plate, spoken line, cues, and a pulsing advance chevron.

```jsx
<DialogueBox
  speaker="Veyra Solenne"
  title="Harbor Captain"
  accent="var(--speaker-amber)"
  emotion="guarded"
  cues={[{label:"steps back", kind:"movement"}, {label:"won't meet your eyes", kind:"mannerism"}]}
  text="You came back. After everything — you came back."
  onAdvance={next}
/>
```

`align="right"` mirrors for a right-side speaker. Composes `Portrait`, `NamePlate`, and `CueChip`. Click anywhere on the box to advance.
