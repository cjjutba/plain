import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blade", as: "line", d: "M8.1 7.9l5.4-5.4M11.3 4.7l2.1 2.1" },
  { part: "bow", as: "body", d: "M5.4 6.95c-2.34 0-3.65 1.31-3.65 3.65s1.31 3.65 3.65 3.65 3.65-1.31 3.65-3.65-1.31-3.65-3.65-3.65Z" },
  { part: "hole", as: "dot", d: "M3.52 11.1a1.38 1.38 0 1 0 2.76 0a1.38 1.38 0 1 0 -2.76 0Z", cut: true, stone: true },
]

/* It gets a grip, turns in the lock and springs back. */
const motion: IconMotion = {
  blade: swing(-14, "5.25px 10.75px"),
  bow: swing(-14, "5.25px 10.75px"),
  hole: swing(-14, "5.25px 10.75px"),
}

function KeyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KeyIcon }
