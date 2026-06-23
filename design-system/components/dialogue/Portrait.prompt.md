**Portrait** — framed character bust; dims + desaturates when not the active speaker.

```jsx
<Portrait name="Veyra" accent="var(--speaker-amber)" emotion="guarded" active />
<Portrait src="/art/kael.png" name="Kael" accent="var(--speaker-azure)" active={false} />
```

Pass `src` for real art; otherwise it renders a tinted initial. `shape`: `rounded | circle | square`. `emotion` adds a state label across the bottom.
