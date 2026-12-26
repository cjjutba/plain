import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "shackle", as: "line", d: "M6.9 6.4v-.65a1.1 1.1 0 0 1 2.2 0v.65", cut: true },
  { part: "mark", as: "body", d: "M6.75 6.4h2.5c.53 0 .85 .32 .85 .85v1.2c0 .53-.32 .85-.85 .85h-2.5c-.53 0-.85-.32-.85-.85v-1.2c0-.53 .32-.85 .85-.85Z", cut: true, joined: true, stone: true },
]

/* The lock clicks shut. */
const settling = settle(0.4)
const motion: IconMotion = {
  bubble: settling,
  shackle: [settling, stretchY(0.72, "8px 6.4px")],
  mark: settling,
}

function MessageLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageLockIcon }
