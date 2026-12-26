import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M13 8a5 5 0 1 1 -10 0a5 5 0 1 1 10 0Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M8 1.25v3.5M8 11.25v3.5M1.25 8h3.5M11.25 8h3.5", lined: true, stone: true },
  { part: "lines", as: "line", d: "M8 1.25V3M8 13v1.75M1.25 8H3M13 8h1.75", filled: true, stone: true },
  { part: "lines", as: "line", d: "M8 4.6v1.15M8 10.25v1.15M4.6 8h1.15M10.25 8h1.15", cut: true, filled: true, stone: true },
]

/* It closes in on its mark. */
const motion: IconMotion = {
  ring: pop(0.88),
  lines: pop(1.1),
}

function CrosshairIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CrosshairIcon }
