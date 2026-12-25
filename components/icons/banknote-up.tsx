import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "note", as: "body", d: "M3.75 1.75h8.5c1.4 0 2.25 .86 2.25 2.25v2.75c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-2.75c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "seal", as: "dot", d: "M9.4 5.4a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", cut: true },
  { part: "mark", as: "line", d: "M8 14.75v-3M6.25 13.15L7.55 11.85Q8 11.24 8.45 11.85L9.75 13.15", stone: true },
]

/* The money goes out. */
const motion: IconMotion = {
  note: settle(0.3),
  seal: settle(0.3),
  mark: nudge(0, -0.6),
}

function BanknoteUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BanknoteUpIcon }
