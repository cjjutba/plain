import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "globe", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "line", as: "line", d: "M8 1.5c-1.75 1.8-2.6 4-2.6 6.5s.85 4.7 2.6 6.5c1.75-1.8 2.6-4 2.6-6.5S9.75 3.3 8 1.5Z", cut: true, joined: true, stone: true },
  { part: "globe", as: "line", d: "M1.5 8h13", cut: true },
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
