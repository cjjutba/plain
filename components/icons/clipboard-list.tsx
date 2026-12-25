import { Icon, pop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "dots", as: "dot", d: "M6.4 7.5a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", cut: true },
  { part: "dots", as: "dot", d: "M6.4 10.75a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", cut: true },
  { part: "lines", as: "line", d: "M8 7.5h2.75M8 10.75h2.75", cut: true, stone: true },
  { part: "clip", as: "body", d: "M6.5 1.5h3c.62 0 1 .38 1 1v.5c0 .62-.38 1-1 1h-3c-.62 0-1-.38-1-1v-.5c0-.62 .38-1 1-1Z", over: true },
]

/* The clip bites and the lines are written. */
const motion: IconMotion = {
  board: settle(0.4, { delay: 120 }),
  dots: pop(0.5, "5.75px 9px"),
  lines: stretch(0.4, "8px 9px", { delay: 80 }),
  clip: settle(0.8),
}

function ClipboardListIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClipboardListIcon }
