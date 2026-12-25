import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "dot", d: "M6.7 2.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z", stone: true },
  { part: "button", as: "line", d: "M8 4.4v.9" },
  { part: "dome", as: "body", d: "M8 5.4c3.35 0 5.35 1.8 5.6 4.7.05.75-.4 1.2-1.2 1.2H3.6c-.8 0-1.25-.45-1.2-1.2.25-2.9 2.25-4.7 5.6-4.7Z" },
  { part: "base", as: "line", d: "M1.9 13.75c4.05.35 8.15.35 12.2 0" },
]

/* The button is pressed and springs up, and the dome gives. */
const motion: IconMotion = {
  button: nudge(0, 1.2),
  dome: stretchY(0.9, "8px 11.3px", { delay: 80 }),
  base: settle(0.2, { delay: 120 }),
}

function ServiceBellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ServiceBellIcon }
