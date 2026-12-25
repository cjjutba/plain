import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "globe", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "line", as: "line", d: "M8 2c-2 1.6-3 3.6-3 6s1 4.4 3 6c2-1.6 3-3.6 3-6S10 3.6 8 2Z", cut: true, stone: true },
  { part: "globe", as: "line", d: "M2 8c4 .55 8 .55 12 0", cut: true },
]

/* The globe turns: its middle line closes to nothing and opens on the other side. */
const motion: IconMotion = {
  line: stretch(0.1),
  globe: pop(0.96),
}

function GlobeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GlobeIcon }
