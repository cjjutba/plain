import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "body", d: "M4 2h8c1.55 0 2.5 .95 2.5 2.5v7c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-7c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "bar", as: "line", d: "M1.75 5.5h12.5", cut: true },
  { part: "mark", as: "line", d: "M8 7.85v3.8M6.1 9.75h3.8", cut: true, stone: true },
]

/* One more window. */
const motion: IconMotion = {
  window: settle(0.2),
  bar: settle(0.2),
  mark: turn(90, "8px 9.75px"),
}

function WindowPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindowPlusIcon }
