**Input** — single-line text field for typed dialogue or commands; amber focus ring, warm sunken fill.

```jsx
<Input value={line} onChange={e => setLine(e.target.value)} placeholder="Say something…" />
<Input mono prefix="/" placeholder="command" />
```

Set `mono` for command entry, `invalid` for errors, `prefix` for a leading glyph/icon. Sizes `sm | md | lg`.
