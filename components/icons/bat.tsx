import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bat", as: "body", d: "M8 6C8.5 6 8.8 5.8 9 5.4L9.6 4L10.25 6.2C11.6 5.9 12.9 5.2 13.75 4C14.6 5.9 14.75 7.9 14.25 10C13 9.2 11.9 9.4 11.1 10.6C10 9.9 8.75 10.5 8 12.25C7.25 10.5 6 9.9 4.9 10.6C4.1 9.4 3 9.2 1.75 10C1.25 7.9 1.4 5.9 2.25 4C3.1 5.2 4.4 5.9 5.75 6.2L6.4 4L7 5.4C7.2 5.8 7.5 6 8 6Z", low: true },
  { part: "eyes", as: "line", d: "M7.1 7.9h.1M8.8 7.9h.1", cut: true, stone: true },
]

/* It flaps its wings. */
const motion: IconMotion = {
  bat: stretch(0.86),
  eyes: nudge(0, -0.3),
}

function BatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatIcon }
