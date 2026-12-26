import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2 8h12" },
  { part: "heads", as: "line", d: "M4.5 11L1.95 8.45Q1.34 8 1.95 7.55L4.5 5M11.5 5L14.05 7.55Q14.66 8 14.05 8.45L11.5 11", joined: true, stone: true },
]

/* It pulls both ways. */
const motion: IconMotion = {
  line: stretch(1.1),
  heads: stretch(1.1),
}

function MoveHorizontalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoveHorizontalIcon }
