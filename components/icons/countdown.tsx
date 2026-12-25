import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M8 1.5a6.5 6.5 0 1 1-6.1 4.25" },
  { part: "ticks", as: "line", d: "M3.4 3.4l.05-.05M5.4 2.05l.05-.05" },
  { part: "mark", as: "line", d: "M6.4 5.5h2.4c.4 0 .6.35.35.65L7.75 7.6c1.1-.05 1.95.55 1.95 1.6 0 1.15-.8 1.8-1.95 1.8-.7 0-1.25-.25-1.6-.75", stone: true },
]

/* It counts down. */
const motion: IconMotion = {
  ring: turn(-360),
  ticks: turn(-360),
  mark: pop(0.8),
}

function CountdownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CountdownIcon }
