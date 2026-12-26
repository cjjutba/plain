import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M8 2v12" },
  { part: "heads", as: "line", d: "M5 4.5L7.55 1.95Q8 1.34 8.45 1.95L11 4.5M11 11.5L8.45 14.05Q8 14.66 7.55 14.05L5 11.5", joined: true, stone: true },
]

/* It pulls both ways. */
const motion: IconMotion = {
  line: stretchY(1.1),
  heads: stretchY(1.1),
}

function MoveVerticalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoveVerticalIcon }
