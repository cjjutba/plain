import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cross", as: "line", d: "M8 1v4.9M6.5 2.4h3", stone: true },
  { part: "body", as: "body", d: "M8 6c.6-1.1 1.6-1.5 2.75-1.5 1.75 0 3 1.1 3 2.75 0 1.75-1.35 2.75-2 4.25h-7.5c-.65-1.5-2-2.5-2-4.25 0-1.65 1.25-2.75 3-2.75C6.4 4.5 7.4 4.9 8 6Z", low: true },
  { part: "base", as: "body", d: "M4.25 11.5h7.5c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7.5c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* He stands tall. */
const motion: IconMotion = {
  cross: nudge(0, -0.38),
  body: stretchY(1.07, "8px 11.5px"),
}

function ChessKingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChessKingIcon }
