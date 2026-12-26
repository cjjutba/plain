import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "globe", as: "line", d: "M14.4 6.9A6.5 6.5 0 1 0 6.9 14.4M1.83 6h12.34M1.83 10h4.17M8 1.6C6.2 3.4 5.3 5.6 5.3 8c0 1.2.2 2.35.65 3.45M8 1.6c1 1.05 1.75 2.2 2.2 3.4" },
  { part: "shackle", as: "line", d: "M9.9 10.25V9.5a1.35 1.35 0 0 1 2.7 0v.75" },
  { part: "mark", as: "body", d: "M9.45 10.25h3.6c.74 0 1.2 .46 1.2 1.2v1.85c0 .74-.46 1.2-1.2 1.2h-3.6c-.74 0-1.2-.46-1.2-1.2v-1.85c0-.74 .46-1.2 1.2-1.2Z", joined: true, stone: true },
]

/* The tunnel closes. */
const settling = settle(0.3)
const motion: IconMotion = {
  globe: settling,
  shackle: [settling, stretchY(0.72, "11.25px 10.25px")],
  mark: settling,
}

function VpnIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VpnIcon }
