import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "funnel", as: "body", d: "M2.9 2.5h10.2c1.15 0 1.7 1.15 1 2.05L10.4 9c-.3.4-.45.75-.45 1.2v2.1c0 .5-.25.85-.65 1.1l-1.5.85c-.75.4-1.5 0-1.5-.85v-3.2c0-.45-.15-.8-.45-1.2L1.9 4.55c-.7-.9-.15-2.05 1-2.05Z", low: true },
  { part: "level", as: "line", d: "M4.75 5.5h6.5", cut: true, stone: true },
]

/* What goes in comes out below. */
const motion: IconMotion = {
  funnel: settle(0.4),
  level: nudge(0, 0.7),
}

function FunnelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FunnelIcon }
