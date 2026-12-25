import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ear", as: "body", d: "M6.5 3.25C4.4 1.9 1.5 3.1 1.5 6.25c0 2.6 1.4 4.25 3.5 4.25Z", low: true },
  { part: "head", as: "body", d: "M5 6.75c0-3 1.75-4.75 4.4-4.75 2.8 0 4.35 1.75 4.35 4.75v5.4c0 1.55-.85 2.35-2.3 2.35-1.2 0-1.95-.6-1.95-1.6 0-.75.45-1.15 1.05-1.15V10.5H8.5C6.25 10.5 5 9.25 5 6.75Z", over: true, low: true },
  { part: "eye", as: "line", d: "M10 6.4h.1", cut: true, stone: true },
  { part: "tusk", as: "line", d: "M8.5 10.5v1.75" },
]

/* It lifts its trunk. */
const motion: IconMotion = {
  ear: swing(-9, "6.5px 7px"),
  head: settle(0.4),
  eye: settle(0.4),
  tusk: settle(0.4),
}

function ElephantIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ElephantIcon }
