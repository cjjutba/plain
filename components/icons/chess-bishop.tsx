import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "dot", d: "M8.6 1.5a.6 .6 0 1 1 -1.2 0a.6 .6 0 1 1 1.2 0Z", stone: true },
  { part: "body", as: "body", d: "M8 3C9.8 4.1 11.25 5.9 11.25 7.75C11.25 9.4 10.4 10.4 10.4 11.5L8 11.5L5.6 11.5C5.6 10.4 4.75 9.4 4.75 7.75C4.75 5.9 6.2 4.1 8 3Z", low: true },
  { part: "cut", as: "line", d: "M8.25 7.5l1.25-1.75", cut: true },
  { part: "base", as: "body", d: "M4.75 11.5h6.5c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-6.5c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* It slides across the board. */
const motion: IconMotion = {
  ball: nudge(1, 0),
  body: nudge(1, 0),
  cut: nudge(1, 0),
  base: nudge(1, 0),
}

function ChessBishopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChessBishopIcon }
