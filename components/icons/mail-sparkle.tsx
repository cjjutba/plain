import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mail", as: "body", d: "M4.25 3H8.4c.1 2.6 1.6 4.25 4.1 4.6.8.1 1.4.1 2-.1v3.25c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75v-5C1.5 3.9 2.4 3 4.25 3Z", low: true, joined: true },
  { part: "flap", as: "line", d: "M2 5.25l4.6 3.5c.95.7 1.85.7 2.8 0l.7-.55", cut: true },
  { part: "mark", as: "body", d: "M12.5 1.15C12.92 2.96 13.29 3.33 15.1 3.75C13.29 4.17 12.92 4.54 12.5 6.35C12.08 4.54 11.71 4.17 9.9 3.75C11.71 3.33 12.08 2.96 12.5 1.15Z", stone: true },
]

/* It writes the reply. */
const motion: IconMotion = {
  mail: settle(0.3),
  flap: settle(0.3),
  mark: turn(90, "12.5px 3.75px"),
}

function MailSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailSparkleIcon }
