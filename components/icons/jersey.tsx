import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shirt", as: "body", d: "M5.5 1.75c.5.9 1.35 1.35 2.5 1.35s2-.45 2.5-1.35l3.1 1.4c.6.3.9.7.9 1.4v2c0 .35-.15.5-.5.5h-1.75v5.7c0 1-.5 1.5-1.5 1.5h-5.5c-1 0-1.5-.5-1.5-1.5v-5.7H2c-.35 0-.5-.15-.5-.5v-2c0-.7.3-1.1.9-1.4Z", low: true },
  { part: "number", as: "line", d: "M7 7.1L8.4 6v5.25", cut: true, stone: true },
]

/* It is number one. */
const motion: IconMotion = {
  shirt: settle(0.4),
  number: hop(0.7, "8px 11px"),
}

function JerseyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JerseyIcon }
