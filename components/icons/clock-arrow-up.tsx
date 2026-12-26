import { Icon, nudge, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M14.45 7.2A6.5 6.5 0 1 0 8.8 14.45" },
  { part: "hands", as: "line", d: "M8 4.5V8l1.75 1.15" },
  { part: "mark", as: "line", d: "M12.25 14.5v-4.25M10.4 12l1.85-1.85L14.1 12", stone: true },
]

/* It takes longer. */
const motion: IconMotion = {
  ring: settle(0.4),
  hands: twist(-55),
  mark: nudge(0, -0.8, { delay: 60 }),
}

function ClockArrowUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClockArrowUpIcon }
