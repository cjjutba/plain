import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M10.5 12.5v.25c0 1.15-.6 1.75-1.75 1.75H4.25C2.4 14.5 1.5 13.6 1.5 11.75v-5.5C1.5 5.1 2.1 4.5 3.25 4.5h.25V10c0 1.65.85 2.5 2.5 2.5Z", low: true, filled: true },
  { part: "back", as: "line", d: "M10.4 14.1c-.35.25-.8.4-1.4.4H4.25C2.4 14.5 1.5 13.6 1.5 11.75V6.5c0-.7.15-1.15.45-1.5", lined: true },
  { part: "front", as: "body", d: "M7 1.5h3.4c.55 0 1 .2 1.4.6l2.1 2.1c.4.4.6.85.6 1.4V9c0 1.65-.85 2.5-2.5 2.5H7c-1.65 0-2.5-.85-2.5-2.5V4C4.5 2.35 5.35 1.5 7 1.5Z", over: true },
  { part: "fold", as: "line", d: "M9.75 1.5V4c0 1.35.65 2 2 2h2.75", cut: true, stone: true },
]

/* The pages slide apart and close again. */
const motion: IconMotion = {
  back: nudge(-0.8, 0.8),
  front: nudge(0.5, -0.5),
  fold: nudge(0.5, -0.5, { delay: 40 }),
}

function FilesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FilesIcon }
