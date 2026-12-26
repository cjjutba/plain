import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bottom", as: "body", d: "M3 10.75h10c.93 0 1.5 .57 1.5 1.5v0c0 .93-.57 1.5-1.5 1.5h-10c-.93 0-1.5-.57-1.5-1.5v0c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "middle", as: "body", d: "M3 7.75h10c.93 0 1.5 .57 1.5 1.5v0c0 .93-.57 1.5-1.5 1.5h-10c-.93 0-1.5-.57-1.5-1.5v0c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "middle", as: "line", d: "M1.5 10.75h13", cut: true, filled: true },
  { part: "top", as: "body", d: "M3 4.75h10c.93 0 1.5 .57 1.5 1.5v0c0 .93-.57 1.5-1.5 1.5h-10c-.93 0-1.5-.57-1.5-1.5v0c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "top", as: "line", d: "M1.5 7.75h13", cut: true, filled: true },
  { part: "butter", as: "body", d: "M6.7 2.25h2.6c.43 0 .7 .27 .7 .7v1.1c0 .43-.27 .7-.7 .7h-2.6c-.43 0-.7-.27-.7-.7v-1.1c0-.43 .27-.7 .7-.7Z", joined: true, stone: true },
]

/* The stack bounces. */
const motion: IconMotion = {
  bottom: settle(0.2),
  middle: nudge(0, -0.3),
  top: nudge(0, -0.6),
  butter: nudge(0, -0.9),
}

function PancakesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PancakesIcon }
