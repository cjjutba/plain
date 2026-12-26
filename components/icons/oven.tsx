import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "oven", as: "body", d: "M4.5 1.5h7c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-7c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "dials", as: "line", d: "M5 3.75h.1M8 3.75h.1M11 3.75h.1", cut: true },
  { part: "line", as: "line", d: "M2.25 6h11.5", cut: true },
  { part: "window", as: "body", d: "M5.75 8.25h4.5c.62 0 1 .38 1 1v1.75c0 .62-.38 1-1 1h-4.5c-.62 0-1-.38-1-1v-1.75c0-.62 .38-1 1-1Z", cut: true, stone: true },
]

/* The window glows. */
const motion: IconMotion = {
  oven: settle(0.3),
  dials: settle(0.3),
  line: settle(0.3),
  window: pop(0.9, "8px 10px"),
}

function OvenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OvenIcon }
