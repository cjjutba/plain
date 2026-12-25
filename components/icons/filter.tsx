import { Icon, hop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M1.9 4c4 .5 8.2.5 12.2 0" },
  { part: "middle", as: "line", d: "M4.25 8.25c2.5.35 5 .35 7.5 0" },
  { part: "drop", as: "dot", d: "M6.75 12.4a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z", stone: true },
]

/* Each line pinches in and springs out, the widest first, like a funnel. */
const motion: IconMotion = {
  top: stretch(0.72),
  middle: stretch(0.6, "8px 8px", { delay: 60 }),
  drop: hop(1.2, "8px 13.6px", { delay: 120 }),
}

function FilterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FilterIcon }
