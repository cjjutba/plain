import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sausage", as: "body", d: "M4.6 2.4C3 1.8 1.75 2.6 1.75 4.1 1.75 9.9 6.1 14.25 11.9 14.25c1.5 0 2.3-1.25 1.7-2.85-.35-.95-1.05-1.4-2-1.4C8.4 9.9 6.1 7.6 6 4.4c0-.95-.45-1.65-1.4-2Z", low: true, joined: true },
  { part: "marks", as: "line", d: "M4.4 6.9l1.75-.65M6.4 9.9l1.4-1.3M9.4 11.75l.7-1.75", cut: true, stone: true },
]

/* It rolls on the grill. */
const motion: IconMotion = {
  sausage: jiggle(5, "6px 10px"),
  marks: jiggle(5, "6px 10px"),
}

function SausageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SausageIcon }
