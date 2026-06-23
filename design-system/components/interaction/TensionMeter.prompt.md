**TensionMeter** — horizontal gauge for scene state (tension, trust, suspicion). Auto-colors green→amber→red as it rises.

```jsx
<TensionMeter value={72} label="Tension" />
<TensionMeter value={40} label="Trust" invert />
```

`tone` forces a color (`calm | warn | danger | accent`); `invert` flips the auto mapping for tracks where high is good.
