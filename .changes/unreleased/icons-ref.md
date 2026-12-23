---
type: breaking
---

The `ref` of an icon is the svg itself, with `play` added to it. Write the type when you use a function, `ref={(icon: IconHandle | null) => icon?.play()}`. `useRef<IconHandle>` works as before.
