import { Icon, blink, jiggle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "dot", d: "M5.5 3.9a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
  { part: "ears", as: "dot", d: "M14.5 3.9a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
  { part: "head", as: "body", d: "M13.75 8.5a5.75 5.75 0 1 1 -11.5 0a5.75 5.75 0 1 1 11.5 0Z", over: true, low: true },
  { part: "eyes", as: "dot", d: "M6.95 8a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", cut: true },
  { part: "eyes", as: "dot", d: "M11.75 8a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", cut: true },
  { part: "nose", as: "line", d: "M7.5 10.9h1", cut: true },
]

/* It blinks. */
const motion: IconMotion = {
  ears: jiggle(6, "8px 9px"),
  head: swing(4),
  eyes: [swing(4), blink("8px 8px")],
  nose: swing(4),
}

function PandaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PandaIcon }
