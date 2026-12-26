import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "panel", as: "body", d: "M5.25 1.5h5.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-5.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "screen", as: "body", d: "M6.2 4h3.6c.43 0 .7 .27 .7 .7v.6c0 .43-.27 .7-.7 .7h-3.6c-.43 0-.7-.27-.7-.7v-.6c0-.43 .27-.7 .7-.7Z", cut: true },
  { part: "one", as: "line", d: "M6 9h.1", cut: true, stone: true },
  { part: "two", as: "line", d: "M8 9h.1", cut: true, stone: true },
  { part: "three", as: "line", d: "M10 9h.1", cut: true, stone: true },
  { part: "rest", as: "line", d: "M6 11.75h.1M8 11.75h.1M10 11.75h.1", cut: true, stone: true },
]

/* The code is typed. */
const motion: IconMotion = {
  panel: settle(0.2),
  screen: settle(0.2),
  one: pop(0.1, "6.05px 9px"),
  two: pop(0.1, "8.05px 9px", { delay: 110 }),
  three: pop(0.1, "10.05px 9px", { delay: 220 }),
  rest: settle(0.2),
}

function AlarmPanelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlarmPanelIcon }
