import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.25h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 13.85c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1-1.1-.6-1.65-1.65-1.65-3.25v-2.5c0-2.35 1.15-3.5 3.5-3.5Z", low: true },
  { part: "mark", as: "body", d: "M7.8 4.64C7.93 4.37 8.07 4.37 8.2 4.64L8.73 5.84C8.79 5.98 8.92 6.07 9.07 6.08L10.38 6.22C10.67 6.25 10.72 6.4 10.5 6.59L9.52 7.48C9.41 7.57 9.36 7.72 9.39 7.87L9.66 9.16C9.73 9.45 9.61 9.54 9.35 9.39L8.21 8.73C8.08 8.66 7.92 8.66 7.79 8.73L6.65 9.39C6.39 9.54 6.27 9.45 6.34 9.16L6.61 7.87C6.64 7.72 6.59 7.57 6.48 7.48L5.5 6.59C5.28 6.4 5.33 6.25 5.62 6.22L6.93 6.08C7.08 6.07 7.21 5.98 7.27 5.84Z", cut: true, stone: true },
]

/* The stars light up. */
const motion: IconMotion = {
  bubble: settle(0.3),
  mark: turn(72, "8px 7.2px"),
}

function RatingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RatingIcon }
