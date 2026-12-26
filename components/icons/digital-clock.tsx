import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M3.75 3.5h8.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "digits", as: "line", d: "M4.5 6.25h1.75v3.5M9.75 6.25h1.75v1.75H9.75v1.75h1.75", cut: true },
  { part: "up", as: "line", d: "M8 7v.1", cut: true, stone: true },
  { part: "down", as: "line", d: "M8 9v.1", cut: true, stone: true },
]

/* The colon blinks. */
const motion: IconMotion = {
  case: settle(0.2),
  digits: settle(0.2),
  up: pop(0.1, "8px 7.05px"),
  down: pop(0.1, "8px 9.05px", { delay: 90 }),
}

function DigitalClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DigitalClockIcon }
