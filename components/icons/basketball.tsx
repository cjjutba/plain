import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "seams", as: "line", d: "M3.6 3.4c2.4 2.6 2.4 6.6 0 9.2M12.4 3.4c-2.4 2.6-2.4 6.6 0 9.2", cut: true },
  { part: "cross", as: "line", d: "M8 1.75v12.5M1.75 8h12.5", cut: true, joined: true, stone: true },
]

/* It bounces. */
const motion: IconMotion = {
  ball: hop(1.4, "8px 14.5px"),
  seams: hop(1.4, "8px 14.5px"),
  cross: hop(1.4, "8px 14.5px"),
}

function BasketballIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BasketballIcon }
