import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M3 3.5h10c.93 0 1.5 .57 1.5 1.5v6.5c0 .93-.57 1.5-1.5 1.5h-10c-.93 0-1.5-.57-1.5-1.5v-6.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "ribs", as: "line", d: "M4.5 6v4.5M6.85 6v4.5M9.15 6v4.5M11.5 6v4.5", cut: true, stone: true },
]

/* It is set down. */
const motion: IconMotion = {
  box: settle(0.8),
  ribs: settle(0.8),
}

function ContainerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ContainerIcon }
