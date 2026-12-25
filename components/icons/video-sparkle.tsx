import { Icon, nudge, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "camera", as: "body", d: "M4 3.5h4c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-4c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "lens", as: "body", d: "M12.25 7l1.45-1.05c.45-.35.8-.15.8.4v3.3c0 .55-.35.75-.8.4L12.25 9Z", low: true },
  { part: "mark", as: "body", d: "M6 5.25C6.44 7.16 6.84 7.56 8.75 8C6.84 8.44 6.44 8.84 6 10.75C5.56 8.84 5.16 8.44 3.25 8C5.16 7.56 5.56 7.16 6 5.25Z", cut: true, stone: true },
]

/* It makes the video. */
const motion: IconMotion = {
  camera: settle(0.3),
  lens: nudge(0.7, 0),
  mark: turn(90, "6px 8px"),
}

function VideoSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VideoSparkleIcon }
