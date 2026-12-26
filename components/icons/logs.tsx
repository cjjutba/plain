import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v7.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-7.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "marks", as: "line", d: "M4.25 5.25h.1M4.25 8h.1M4.25 10.75h.1", cut: true, stone: true },
  { part: "one", as: "line", d: "M6.75 5.25h5", cut: true },
  { part: "two", as: "line", d: "M6.75 8h3.5", cut: true },
  { part: "three", as: "line", d: "M6.75 10.75h4.5", cut: true },
]

/* A new line comes in. */
const motion: IconMotion = {
  page: settle(0.2),
  marks: settle(0.2),
  one: stretch(0.6, "6.75px 5.25px"),
  two: stretch(0.6, "6.75px 8px", { delay: 90 }),
  three: stretch(0.6, "6.75px 10.75px", { delay: 180 }),
}

function LogsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LogsIcon }
