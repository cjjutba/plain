import { Icon, blink, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v7.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-7.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "marks", as: "line", d: "M4.25 5.25h.1M4.25 8h.1M4.25 10.75h.1", cut: true, stone: true },
  { part: "lines", as: "line", d: "M6.75 5.25h5M6.75 8h3.5M6.75 10.75h4.5", cut: true },
]

/* A new line comes in. */
const motion: IconMotion = {
  page: settle(0.2),
  marks: blink("4.25px 8px"),
  lines: nudge(0, -0.6),
}

function LogsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LogsIcon }
