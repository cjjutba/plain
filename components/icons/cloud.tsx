import { Icon, drift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.6 13c-1.9 0-3.1-1.3-3.1-3 0-1.6 1-2.7 2.5-3C4.5 4.6 6 3.2 8.2 3.2c2.3 0 3.9 1.5 4.2 3.8 1.4.3 2.1 1.4 2.1 2.8 0 1.9-1.3 3.2-3.3 3.2Z" },
  { part: "glint", as: "line", d: "M6 7.6c.2-1 .8-1.7 1.8-1.9", cut: true, stone: true },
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
