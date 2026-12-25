import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4 1.5h8c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M3.5 5.51l1.01 1.01 1.99 -2.25", cut: true, stone: true },
  { part: "text", as: "line", d: "M8 5h3.75M8 8.35h3.75M8 11.5h2.25", cut: true },
]

/* An option is chosen. */
const motion: IconMotion = {
  box: settle(0.2),
  mark: draw(),
  text: settle(0.3),
}

function ListBoxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListBoxIcon }
