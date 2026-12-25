import { Icon, drift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.75 13C2.85 13 1.5 11.7 1.5 9.95c0-1.55 1-2.7 2.5-3C4.4 4.6 6.1 3 8.4 3c2.35 0 4.05 1.6 4.3 3.9 1.1.35 1.8 1.4 1.8 2.75 0 2-1.35 3.35-3.35 3.35Z" },
  { part: "glint", as: "line", d: "M6 7.5c.2-1.2.95-1.9 2.1-2", cut: true, stone: true },
]

/* It drifts from side to side. */
const motion: IconMotion = {
  cloud: drift(1.3),
  glint: drift(1.6, { delay: 50 }),
}

function CloudIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudIcon }
