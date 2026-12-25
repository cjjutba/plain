import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wheels", as: "body", d: "M6.65 10.75a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", stone: true },
  { part: "wheels", as: "body", d: "M14.85 10.75a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", stone: true },
  { part: "frame", as: "line", d: "M3.9 10.75L6 6.25h4.5l-2.6 4.5h-4M6 6.25L5.6 4.5M4.5 4.25h2.25M12.1 10.75L9.9 3.25h1.85" },
]

/* The frame darts forward, and the wheels sink a little. */
const motion: IconMotion = {
  wheels: settle(0.3),
  frame: nudge(0.8, 0),
}

function BikeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BikeIcon }
