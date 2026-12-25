import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mail", as: "body", d: "M4.25 3h7.5c1.85 0 2.75.9 2.75 2.75V8a4.2 4.2 0 0 0-6.6 4.99L4.25 13C2.4 13 1.5 12.1 1.5 10.25v-4.5C1.5 3.9 2.4 3 4.25 3Z", low: true },
  { part: "flap", as: "line", d: "M2 5l4.75 3.4c.8.55 1.7.55 2.5 0L14 5", cut: true },
  { part: "mark", as: "line", d: "M10 11.75h4", stone: true },
]

/* It is taken away. */
const motion: IconMotion = {
  mail: settle(0.3),
  flap: settle(0.3),
  mark: stretch(0.5, "12px 11.75px"),
}

function MailMinusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailMinusIcon }
