import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 5.1c0-1.1-.35-1.9-1-2.6" },
  { part: "apple", as: "body", d: "M8 5.1C8.9 4.6 9.7 4.25 10.75 4.25C12.95 4.25 14 6 14 8.25C14 11.4 11.9 14.5 9.9 14.5C9.2 14.5 8.7 14.2 8 14.2C7.3 14.2 6.8 14.5 6.1 14.5C4.1 14.5 2 11.4 2 8.25C2 6 3.05 4.25 5.25 4.25C6.3 4.25 7.1 4.6 8 5.1Z", low: true, joined: true },
  { part: "leaf", as: "body", d: "M9 3.25c.1-1.35 1-2.15 2.4-2.1-.05 1.4-1 2.2-2.4 2.1Z", stone: true },
  { part: "shine", as: "line", d: "M4.6 8.25c0-.9.35-1.45 1.1-1.65", cut: true },
]

/* It drops, and the leaf flutters. */
const dropping = settle(0.6)
const motion: IconMotion = {
  stem: [dropping, swing(6, "8px 5px")],
  apple: dropping,
  leaf: [dropping, swing(-18, "9px 3.25px")],
  shine: dropping,
}

function AppleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AppleIcon }
