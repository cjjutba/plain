import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "speaker", as: "body", d: "M6.1 3.1c.95-.75 1.9-.3 1.9.9v8c0 1.2-.95 1.65-1.9.9L4.3 11.45c-.35-.3-.7-.45-1.15-.45C2 11 1.5 10.4 1.5 9.35v-2.7C1.5 5.6 2 5 3.15 5c.45 0 .8-.15 1.15-.45Z" },
  { part: "cross", as: "line", d: "M11 6.25l3.5 3.5M14.5 6.25L11 9.75", stone: true },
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
