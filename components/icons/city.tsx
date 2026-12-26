import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "side", as: "body", d: "M9 6h3c1.65 0 2.5.85 2.5 2.5v6H9Z", low: true },
  { part: "tower", as: "body", d: "M4 1.5h2.5C8.15 1.5 9 2.35 9 4v10.5H1.5V4c0-1.65.85-2.5 2.5-2.5Z", joined: true, stone: true },
  { part: "windows", as: "line", d: "M4 4.75h.1M6.4 4.75h.1M4 7.75h.1M6.4 7.75h.1M4 10.75h.1M6.4 10.75h.1", cut: true },
  { part: "side", as: "line", d: "M11.7 9h.1M11.7 11.75h.1", cut: true },
]

/* The towers grow up. */
const motion: IconMotion = {
  side: nudge(0, -0.7, { delay: 60 }),
  tower: nudge(0, -0.7),
  windows: nudge(0, -0.7),
}

function CityIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CityIcon }
