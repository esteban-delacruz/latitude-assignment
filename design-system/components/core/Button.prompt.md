**Button** — the primary tappable control for scene chrome; amber to affirm, ember to advance a beat.

```jsx
<Button variant="action" iconRight={<SendIcon />}>Speak</Button>
<Button variant="ghost" size="sm">Skip</Button>
```

Variants: `primary` (amber fill), `action` (ember fill — use for the single advance/commit action), `ghost` (outline), `quiet` (text-only). Sizes `sm | md | lg`. Supports `iconLeft` / `iconRight`, `fullWidth`, `disabled`. Hover lightens the fill; press nudges down 1px and blooms a warm glow.
