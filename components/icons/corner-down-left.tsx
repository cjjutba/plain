import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13.6 3v2.1c0 2.7-1.4 4.15-4.1 4.15H3" },
  { part: "head", as: "line", d: "M6.3 13.15C5.69 11.24 4.48 9.94 2.4 9.25C4.48 8.56 5.69 7.26 6.3 5.35", stone: true },
]

/* The return key: it draws back, darts to the start of the line and springs home. */
const motion: IconMotion = {
  line: nudge(-1.1, 0),
  head: nudge(-1.4, 0),
}

function CornerDownLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornerDownLeftIcon }
