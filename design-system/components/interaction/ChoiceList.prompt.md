**ChoiceList** — vertical, number-keyed response options with consequence hints.

```jsx
<ChoiceList
  choices={[
    {id:"trust", label:"\u201CThen tell me the truth.\u201D", hint:"EMPATHY", tone:"neutral"},
    {id:"push",  label:"\u201CYou\u2019re lying to me.\u201D", hint:"PRESS \u00B7 risky", tone:"risk"},
    {id:"leave", label:"Say nothing. Turn to go.", tone:"bold"},
  ]}
  onSelect={(id) => advance(id)}
/>
```

`tone`: `neutral | bold | risk` (risk = ember). `hint` shows an uppercase consequence/skill tag. `locked` disables an option.
