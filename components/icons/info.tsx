import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "stem", as: "line", d: "M8 7.9v3.4", cut: true },
  { part: "dot", as: "dot", d: "M6.79 4.95a1.21 1.21 0 1 0 2.42 0a1.21 1.21 0 1 0 -2.41 0Z", cut: true, stone: true },
]

/* The dot squats, hops off the stem and lands on it. */
const motion: IconMotion = {
  dot: hop(1.6, "8px 6px"),
  stem: settle(0.35, { delay: 260 }),
}

function InfoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { InfoIcon }
