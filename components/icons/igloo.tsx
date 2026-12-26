import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dome", as: "body", d: "M1.5 12.25a6.5 7.5 0 0 1 13 0c0 .65-.35 1-1 1h-11c-.65 0-1-.35-1-1Z", low: true, joined: true },
  { part: "bricks", as: "line", d: "M2.4 8.75h11.2M8 5v3.5M5 9v2.5", cut: true },
  { part: "door", as: "body", d: "M9 13.25v-1.5a1.6 1.6 0 0 1 3.2 0v1.5Z", cut: true, joined: true, stone: true },
]

/* Warm inside. */
const motion: IconMotion = {
  dome: settle(0.4),
  bricks: settle(0.4),
  door: settle(0.4),
}

function IglooIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IglooIcon }
