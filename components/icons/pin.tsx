import { Icon, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "needle", as: "line", d: "M6.56 9.94l-1.88 3", stone: true },
  { part: "pin", as: "body", d: "M9.55 1.68l3.13 1.95c.82 .51 .92 1.37 .26 2.05l-1.4 1.41c-.34 .36-.46 .74-.35 1.21l.32 1.23c.37 1.6-.97 2.83-2.41 1.93l-5.02-3.14c-1.44-.9-.93-2.64 .68-3.01l1.24-.25c.47-.11 .76-.39 .93-.85l.66-1.88c.32-.88 1.14-1.18 1.96-.66Z" },
]

/* It is pulled out and pressed back in. */
const motion: IconMotion = {
  pin: hop(1.6, "8px 10.6px"),
  needle: nudge(0, -0.8),
}

function PinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PinIcon }
