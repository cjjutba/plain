import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M3.75 4h8.5c1.4 0 2.25 .86 2.25 2.25v3.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-3.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "letters", as: "line", d: "M3.75 9.75L5.25 6.25 6.75 9.75M4.3 8.75h1.9M8.5 9.75v-3.5h1.1c.75 0 1.25.4 1.25 1.05S10.35 8.4 9.6 8.4H8.5M12.5 6.25v3.5", cut: true, stone: true },
]

/* The call goes through. */
const motion: IconMotion = {
  box: settle(0.2),
  letters: nudge(0, -0.5),
}

function ApiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ApiIcon }
