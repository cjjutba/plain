import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rod", as: "line", d: "M1.75 14.25L10.75 1.75" },
  { part: "reel", as: "dot", d: "M6.6 11.25a1.2 1.2 0 1 1 -2.4 0a1.2 1.2 0 1 1 2.4 0Z" },
  { part: "hook", as: "line", d: "M10.75 1.75c2.25.5 3.25 1.9 3.25 4.25v4.25a1.75 1.75 0 0 1-3.5 0V9", stone: true },
]

/* A fish bites. */
const motion: IconMotion = {
  rod: swing(5, "2px 14px"),
  reel: swing(5, "2px 14px"),
  hook: nudge(0, 1),
}

function FishingRodIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FishingRodIcon }
