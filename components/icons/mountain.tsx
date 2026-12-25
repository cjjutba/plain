import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M10.63 5.82C10.86 5.31 11.15 5.31 11.4 5.81L14.73 12.58C15.08 13.31 14.81 13.75 14 13.75L8 13.75C7.38 13.75 7.16 13.4 7.42 12.84Z", low: true },
  { part: "front", as: "body", d: "M5.76 2.9C6.03 2.34 6.38 2.34 6.67 2.88L11.7 12.42C12.13 13.25 11.83 13.75 10.9 13.75L1.9 13.75C.97 13.75 .65 13.24 1.06 12.4Z", over: true },
  { part: "snow", as: "line", d: "M4.1 7.1l1.15 1 1-1 1 1 1.1-1", cut: true, stone: true },
]

/* The peaks rise one after the other. */
const motion: IconMotion = {
  back: nudge(0, -0.8, { delay: 60 }),
  snow: nudge(0, -0.8),
  front: nudge(0, -0.8),
}

function MountainIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MountainIcon }
