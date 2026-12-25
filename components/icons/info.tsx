import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "stem", as: "line", d: "M8 7.5v3.75", cut: true },
  { part: "dot", as: "dot", d: "M8.75 4.9a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
]

/* The dot squats, hops off the stem and lands on it. */
const motion: IconMotion = {
  dot: hop(1.6, "8px 6px"),
  stem: settle(0.35, { delay: 260 }),
  ring: settle(0.3, { delay: 260 }),
}

function InfoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { InfoIcon }
