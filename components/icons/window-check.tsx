import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "body", d: "M4 2h8c1.55 0 2.5 .95 2.5 2.5v7c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-7c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "bar", as: "line", d: "M1.75 5.5h12.5", cut: true },
  { part: "mark", as: "line", d: "M5.7 10.17l1.55 1.55 3.05 -3.45", cut: true, stone: true },
]

/* It is ready. */
const motion: IconMotion = {
  window: settle(0.2),
  bar: settle(0.2),
  mark: draw(),
}

function WindowCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindowCheckIcon }
