import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "speaker", as: "body", d: "M6.6 2.9c1-.8 2.05-.3 2.05 1v8.2c0 1.3-1.05 1.8-2.05 1l-1.5-1.2c-.35-.3-.75-.4-1.2-.4h-.2c-1.45 0-2.2-1.1-2.2-3.5s.75-3.5 2.2-3.5h.2c.45 0 .85-.1 1.2-.4Z" },
  { part: "cross", as: "line", d: "M11.1 6.4l3.2 3.2M14.3 6.4l-3.2 3.2", stone: true },
]

/* The cross makes a quarter turn and rocks back. */
const motion: IconMotion = {
  cross: turn(90, "12.7px 8px"),
  speaker: pop(0.95, "4px 8px"),
}

function VolumeOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VolumeOffIcon }
