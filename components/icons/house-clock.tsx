import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 1.75C8.7 1.75 9.2 2 9.75 2.45L13.1 5.3C13.75 5.85 14 6.4 14 7.2L14 11.5C14 13.35 13.1 14.25 11.25 14.25L8 14.25L4.75 14.25C2.9 14.25 2 13.35 2 11.5L2 7.2C2 6.4 2.25 5.85 2.9 5.3L6.25 2.45C6.8 2 7.3 1.75 8 1.75Z", low: true },
  { part: "dial", as: "line", d: "M10.75 8.9a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", cut: true },
  { part: "mark", as: "line", d: "M8 7.5v1.4l1 .7", cut: true, stone: true },
]

/* The viewing is soon. */
const motion: IconMotion = {
  house: settle(0.4),
  dial: settle(0.2),
  mark: turn(360, "8px 8.9px"),
}

function HouseClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HouseClockIcon }
