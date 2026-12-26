import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "crown", as: "body", d: "M2.25 4.5L5 7.25 6 3l2 3.75L10 3l1 4.25 2.75-2.75-1.6 7h-8.3Z", low: true },
  { part: "ball", as: "dot", d: "M8.6 2a.6 .6 0 1 1 -1.2 0a.6 .6 0 1 1 1.2 0Z", stone: true },
  { part: "base", as: "body", d: "M4.25 11.5h7.5c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7.5c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* She takes a bow. */
const motion: IconMotion = {
  crown: stretchY(0.9, "8px 11.5px"),
  ball: nudge(0, 0.6),
  base: settle(0.3),
}

function ChessQueenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChessQueenIcon }
