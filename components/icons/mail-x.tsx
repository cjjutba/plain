import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mail", as: "body", d: "M4.25 3h7.5c1.85 0 2.75.9 2.75 2.75V8a4.2 4.2 0 0 0-6.6 4.99L4.25 13C2.4 13 1.5 12.1 1.5 10.25v-4.5C1.5 3.9 2.4 3 4.25 3Z", low: true },
  { part: "flap", as: "line", d: "M2 5l4.75 3.4c.8.55 1.7.55 2.5 0L14 5", cut: true },
  { part: "mark", as: "line", d: "M10.4 10.15l3.2 3.2M13.6 10.15l-3.2 3.2", stone: true },
]

/* It is turned away. */
const motion: IconMotion = {
  mail: settle(0.3),
  flap: settle(0.3),
  mark: jiggle(10, "12px 11.75px"),
}

function MailXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailXIcon }
