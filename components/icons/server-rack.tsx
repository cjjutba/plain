import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rack", as: "body", d: "M4.75 1.5h6.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-6.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "rows", as: "line", d: "M2.75 5.8h10.5M2.75 10.2h10.5", cut: true },
  { part: "one", as: "line", d: "M5.25 3.65h.1", cut: true, stone: true },
  { part: "two", as: "line", d: "M5.25 8h.1", cut: true, stone: true },
  { part: "three", as: "line", d: "M5.25 12.35h.1", cut: true, stone: true },
  { part: "slots", as: "line", d: "M8.5 3.65h2.25M8.5 8h2.25M8.5 12.35h2.25", cut: true },
]

/* The lights blink. */
const motion: IconMotion = {
  rack: settle(0.2),
  rows: settle(0.2),
  slots: settle(0.2),
  one: pop(0.2, "5.3px 3.65px"),
  two: pop(0.2, "5.3px 8px", { delay: 110 }),
  three: pop(0.2, "5.3px 12.35px", { delay: 220 }),
}

function ServerRackIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ServerRackIcon }
