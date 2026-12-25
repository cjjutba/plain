import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M5.25 1.5h4c.7 0 1.25.2 1.75.7l1.55 1.55c.5.5.7 1.05.7 1.75v6.25c0 1.85-.9 2.75-2.75 2.75H5.25c-1.65 0-2.5-.85-2.5-2.5V4c0-1.65.85-2.5 2.5-2.5Z", low: true },
  { part: "chip", as: "body", d: "M6.35 7.5h3.3c.68 0 1.1 .42 1.1 1.1v2.3c0 .68-.42 1.1-1.1 1.1h-3.3c-.68 0-1.1-.42-1.1-1.1v-2.3c0-.68 .42-1.1 1.1-1.1Z", cut: true, stone: true },
]

/* The card slides in. */
const motion: IconMotion = {
  card: nudge(0, 1),
  chip: nudge(0, 1, { delay: 30 }),
}

function SimCardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SimCardIcon }
