import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M12.35 12.5c-.1 1.35-.95 2-2.5 2H4C2.35 14.5 1.5 13.65 1.5 12V6.15c0-1.55.65-2.4 2-2.5V10c0 1.65.85 2.5 2.5 2.5Z", low: true, filled: true },
  { part: "back", as: "line", d: "M12.1 13.4c-.4.75-1.15 1.1-2.25 1.1H4C2.35 14.5 1.5 13.65 1.5 12V6.15c0-1.1.35-1.85 1.1-2.25", lined: true },
  { part: "front", as: "body", d: "M7 1.5h5c1.55 0 2.5 .95 2.5 2.5v5c0 1.55-.95 2.5-2.5 2.5h-5c-1.55 0-2.5-.95-2.5-2.5v-5c0-1.55 .95-2.5 2.5-2.5Z", over: true },
  { part: "sun", as: "body", d: "M9 5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
  { part: "hill", as: "line", d: "M6.3 11.3l3.7-3.7c.5-.5 1.15-.5 1.65 0l2.7 2.6", cut: true },
]

/* The pictures slide apart and close again. */
const sliding = nudge(0.5, -0.5)
const motion: IconMotion = {
  back: nudge(-0.7, 0.7),
  front: sliding,
  sun: [sliding, nudge(0, -0.6, { delay: 60 })],
  hill: sliding,
}

function ImagesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ImagesIcon }
