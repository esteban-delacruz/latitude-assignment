**PlayerInputBar** — the player's composer: quick-action row + Say/Do mode toggle + text field (dialogue or slash-commands) + Send. Enter submits.

```jsx
<PlayerInputBar
  value={draft}
  onChange={e => setDraft(e.target.value)}
  onSubmit={(text, mode) => speak(text, mode)}
  mode={mode}
  onModeChange={setMode}
  speaker="Renn"
  actions={[
    {id:"examine", label:"Examine", icon:<EyeIcon/>},
    {id:"reach",   label:"Reach out", icon:<HandIcon/>},
    {id:"draw",    label:"Draw blade", tone:"risk", icon:<SwordIcon/>},
  ]}
/>
```

"Do" mode switches the field to mono with a `/` prefix for commands. Composes `Input` + `Button`. Controlled via `value`/`onChange`.
