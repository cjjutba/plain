import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M3.75 3.5h8.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "line", d: "M6.35 8h3.9M9.1 8v1.25", cut: true, stone: true },
  { part: "bow", as: "line", d: "M6.35 8a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", cut: true, joined: true, stone: true },
  { part: "wave", as: "line", d: "M12 6.5v3", cut: true },
]

/* It is held to the door. */
const held = nudge(0.7, 0)
const motion: IconMotion = {
  card: held,
  mark: held,
  bow: held,
  wave: [held, stretchY(0.45, "12px 8px", { delay: 60 })],
}

function KeyCardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KeyCardIcon }
