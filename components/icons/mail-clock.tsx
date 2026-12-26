import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mail", as: "body", d: "M4.25 3H8.4c.1 2.6 1.6 4.25 4.1 4.6.8.1 1.4.1 2-.1v3.25c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75v-5C1.5 3.9 2.4 3 4.25 3Z", low: true, joined: true },
  { part: "flap", as: "line", d: "M2 5.25l4.6 3.5c.95.7 1.85.7 2.8 0l.7-.55", cut: true },
  { part: "mark", as: "body", d: "M14.5 3.75a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", stone: true },
  { part: "hands", as: "line", d: "M12.25 2.75v1l.6.45", cut: true },
]

/* It goes out later. */
const motion: IconMotion = {
  mail: settle(0.3),
  flap: settle(0.3),
  mark: settle(0.2),
  hands: turn(360, "12.25px 3.75px"),
}

function MailClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailClockIcon }
