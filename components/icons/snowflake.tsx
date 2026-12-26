import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arms", as: "line", d: "M8 1.5l0 13" },
  { part: "arms", as: "line", d: "M13.63 4.75l-11.26 6.5" },
  { part: "arms", as: "line", d: "M13.63 11.25l-11.26-6.5" },
  { part: "tips", as: "line", d: "M6.1 2.4L8 4.3l1.9-1.9", joined: true, stone: true },
  { part: "tips", as: "line", d: "M11.9 3.55L11.2 6.15l2.6 .7", joined: true, stone: true },
  { part: "tips", as: "line", d: "M13.8 9.15L11.2 9.85l.7 2.6", joined: true, stone: true },
  { part: "tips", as: "line", d: "M9.9 13.6L8 11.7l-1.9 1.9", joined: true, stone: true },
  { part: "tips", as: "line", d: "M4.1 12.45L4.8 9.85l-2.6-.7", joined: true, stone: true },
  { part: "tips", as: "line", d: "M2.2 6.85L4.8 6.15l-.7-2.6", joined: true, stone: true },
]

/* It turns as it falls. */
const motion: IconMotion = {
  arms: turn(60),
  tips: turn(60),
}

function SnowflakeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SnowflakeIcon }
