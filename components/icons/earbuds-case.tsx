import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M5.5 3.5h5c2.48 0 4 1.52 4 4v1.5c0 2.48-1.52 4-4 4h-5c-2.48 0-4-1.52-4-4v-1.5c0-2.48 1.52-4 4-4Z", low: true, joined: true },
  { part: "lid", as: "line", d: "M1.75 7h12.5", cut: true },
  { part: "light", as: "line", d: "M8 9.75h.05", cut: true, stone: true },
]

/* The lid lifts. */
const motion: IconMotion = {
  case: settle(0.3),
  lid: nudge(0, -0.6),
  light: pop(0.1, "8.03px 9.75px", { delay: 60 }),
}

function EarbudsCaseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EarbudsCaseIcon }
