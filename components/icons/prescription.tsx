import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "line", d: "M6 11.5v-5h1.75a1.4 1.4 0 0 1 0 2.8H6M7.75 9.3l2.75 3M10.4 9.9l-2 2.4", cut: true, stone: true },
  { part: "clip", as: "body", d: "M6.5 1.5h3c.62 0 1 .38 1 1v.5c0 .62-.38 1-1 1h-3c-.62 0-1-.38-1-1v-.5c0-.62 .38-1 1-1Z", over: true },
]

/* The doctor writes it. */
const motion: IconMotion = {
  board: settle(0.3),
  mark: draw(),
  clip: settle(0.5),
}

function PrescriptionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PrescriptionIcon }
