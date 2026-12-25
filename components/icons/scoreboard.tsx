import { Icon, blink, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "one", as: "line", d: "M3.9 6.6c.2-.8.75-1.15 1.4-1.15.8 0 1.35.5 1.35 1.25 0 1.35-2.65 1.75-2.65 3.85h2.8", cut: true },
  { part: "dots", as: "line", d: "M8.5 6.9v.1M8.5 9.2v.1", cut: true },
  { part: "two", as: "line", d: "M10.4 6.4l1.4-1v5.1", cut: true, stone: true },
]

/* A point is scored. */
const motion: IconMotion = {
  board: settle(0.2),
  one: settle(0.2),
  dots: blink("8.5px 8px"),
  two: hop(1, "11.5px 10.5px"),
}

function ScoreboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScoreboardIcon }
