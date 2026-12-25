import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rails", as: "line", d: "M1.5 3.25h13M1.5 12.75h13" },
  { part: "box", as: "body", d: "M2.85 6h1.8c.68 0 1.1 .42 1.1 1.1v1.8c0 .68-.42 1.1-1.1 1.1h-1.8c-.68 0-1.1-.42-1.1-1.1v-1.8c0-.68 .42-1.1 1.1-1.1Z", stone: true },
  { part: "arrow", as: "line", d: "M8.5 8h5.75M12.4 6L13.95 7.55Q14.56 8 13.95 8.45L12.4 10" },
]

/* The next one moves up. */
const motion: IconMotion = {
  rails: settle(0.2),
  box: nudge(1.4, 0),
  arrow: nudge(0.8, 0),
}

function QueueIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { QueueIcon }
