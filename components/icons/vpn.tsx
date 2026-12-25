import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "globe", as: "line", d: "M14.4 6.9A6.5 6.5 0 1 0 6.9 14.4M1.75 6h12.4M1.7 10h4.3M8 1.5C6.2 3.4 5.3 5.6 5.3 8c0 1.2.2 2.35.65 3.45M8 1.5c1 1.05 1.75 2.2 2.2 3.5" },
  { part: "shackle", as: "line", d: "M9.9 10.25V9.5a1.35 1.35 0 0 1 2.7 0v.75" },
  { part: "mark", as: "body", d: "M9.45 10.25h3.6c.74 0 1.2 .46 1.2 1.2v1.85c0 .74-.46 1.2-1.2 1.2h-3.6c-.74 0-1.2-.46-1.2-1.2v-1.85c0-.74 .46-1.2 1.2-1.2Z", stone: true },
]

/* The tunnel closes. */
const motion: IconMotion = {
  globe: settle(0.3),
  shackle: nudge(0, 0.4),
  mark: settle(0.4),
}

function VpnIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VpnIcon }
