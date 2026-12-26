import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "body", d: "M4 2h8c1.55 0 2.5 .95 2.5 2.5v7c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-7c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "bar", as: "line", d: "M1.75 5.5h12.5", cut: true },
  { part: "mark", as: "line", d: "M6.5 7.9L4.65 9.75 6.5 11.6M9.5 7.9l1.85 1.85L9.5 11.6", cut: true, stone: true },
]

/* The brackets open. */
const motion: IconMotion = {
  window: settle(0.2),
  bar: settle(0.2),
  mark: stretch(1.15, "8px 9.75px"),
}

function WindowCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindowCodeIcon }
