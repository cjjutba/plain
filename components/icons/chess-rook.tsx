import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M3.75 2c0-.35.15-.5.5-.5h1.4c.35 0 .5.15.5.5v1.25H7.1V2c0-.35.15-.5.5-.5h.8c.35 0 .5.15.5.5v1.25h.95V2c0-.35.15-.5.5-.5h1.4c.35 0 .5.15.5.5v2.5c0 1-.5 1.5-1.5 1.5h-5.5c-1 0-1.5-.5-1.5-1.5Z", joined: true, stone: true },
  { part: "body", as: "body", d: "M5.5 6h5l.75 5.75h-6.5Z", low: true },
  { part: "base", as: "body", d: "M4.15 11.75h7.7c.56 0 .9 .34 .9 .9v.95c0 .56-.34 .9-.9 .9h-7.7c-.56 0-.9-.34-.9-.9v-.95c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
]

/* It slides over the board. */
const motion: IconMotion = {
  top: nudge(1, 0),
  body: nudge(1, 0),
  base: nudge(1, 0),
}

function ChessRookIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChessRookIcon }
