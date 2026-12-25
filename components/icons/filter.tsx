import { Icon, hop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M1.5 4.5h13" },
  { part: "middle", as: "line", d: "M4 8h8" },
  { part: "drop", as: "line", d: "M6.5 11.5h3", stone: true },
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
