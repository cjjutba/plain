import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "post", as: "line", d: "M8 11v3.5" },
  { part: "box", as: "body", d: "M5 4h6.25c2.05 0 3.25 1.2 3.25 3.25V10c0 .65-.35 1-1 1h-11c-.65 0-1-.35-1-1V7.5C1.5 5.4 2.9 4 5 4Z", low: true, joined: true },
  { part: "door", as: "line", d: "M8.5 10.75V7.5C8.5 5.6 7.4 4.35 5.7 4.05", cut: true, joined: true },
  { part: "slot", as: "line", d: "M4 7.5h2", cut: true },
  { part: "flag", as: "line", d: "M11.5 7.75V1.75h2", stone: true },
]

/* The flag goes up. */
const motion: IconMotion = {
  post: settle(0.1),
  box: settle(0.2),
  door: settle(0.2),
  slot: settle(0.2),
  flag: swing(-14, "11.5px 7.75px"),
}

function MailboxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailboxIcon }
