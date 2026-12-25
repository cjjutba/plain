import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M4.5 1.5h7c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", stone: true },
  { part: "bottle", as: "body", d: "M4.5 4.5h7V12c0 1.65-.85 2.5-2.5 2.5H7c-1.65 0-2.5-.85-2.5-2.5Z", low: true },
  { part: "label", as: "line", d: "M4.75 7.5h4.5v4h-4.5", cut: true },
]

/* The cap pops up and lands on the bottle. */
const motion: IconMotion = {
  cap: hop(1, "8px 4.5px"),
  bottle: settle(0.4, { delay: 120 }),
  label: settle(0.4, { delay: 120 }),
}

function PillBottleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PillBottleIcon }
