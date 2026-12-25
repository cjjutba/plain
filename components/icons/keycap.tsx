import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "base", as: "body", d: "M4.5 1.5h7c1.86 0 3 1.14 3 3v7c0 1.86-1.14 3-3 3h-7c-1.86 0-3-1.14-3-3v-7c0-1.86 1.14-3 3-3Z", low: true },
  { part: "top", as: "line", d: "M6 3.25h4c1.24 0 2 .76 2 2v3.25c0 1.24-.76 2-2 2h-4c-1.24 0-2-.76-2-2v-3.25c0-1.24 .76-2 2-2Z", cut: true },
  { part: "mark", as: "line", d: "M6.6 6.9h2.8", cut: true, stone: true },
]

/* The key goes down. */
const motion: IconMotion = {
  base: settle(0.4),
  top: nudge(0, 1.1),
  mark: nudge(0, 1.1),
}

function KeycapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KeycapIcon }
