import { Icon, flip, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M14.25 5.75a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", low: true, joined: true },
  { part: "back", as: "line", d: "M9.9 4.4l.85-.6v2.9", cut: true },
  { part: "front", as: "body", d: "M10 10a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", over: true },
  { part: "mark", as: "line", d: "M5.75 8.4v3.2", cut: true, stone: true },
]

/* The coin in front is tossed and lands. */
const motion: IconMotion = {
  back: settle(0.4, { delay: 310 }),
  front: flip(),
  mark: flip(),
}

function CoinsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoinsIcon }
