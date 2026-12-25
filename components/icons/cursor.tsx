import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cursor", as: "body", d: "M3.45 3.83C3.17 2.94 3.53 2.6 4.4 2.94L12.87 6.2C13.51 6.45 13.53 6.79 12.92 7.11L9.63 8.82C9.3 8.99 8.99 9.3 8.82 9.63L7.11 12.92C6.79 13.53 6.48 13.5 6.27 12.85Z", stone: true },
]

/* The pointer darts forward and settles. */
const motion: IconMotion = {
  cursor: nudge(-1.4, -1.4),
}

function CursorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CursorIcon }
