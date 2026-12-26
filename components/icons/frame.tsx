import { Icon, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "down", as: "line", d: "M4 1.5v13M12 1.5v13" },
  { part: "over", as: "line", d: "M1.5 4h13M1.5 12h13", joined: true, stone: true },
]

/* The lines close in. */
const motion: IconMotion = {
  down: stretch(0.85),
  over: stretchY(0.85),
}

function FrameIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FrameIcon }
