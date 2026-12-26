import { Icon, jiggle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M5.6 6.25h4.8c2.23 0 3.6 1.37 3.6 3.6v.05c0 2.23-1.37 3.6-3.6 3.6h-4.8c-2.23 0-3.6-1.37-3.6-3.6v-.05c0-2.23 1.37-3.6 3.6-3.6Z", low: true, joined: true },
  { part: "stripes", as: "line", d: "M6.5 6.5v6.75M9.75 6.5v6.75", cut: true },
  { part: "eye", as: "line", d: "M4.25 9h.1", cut: true },
  { part: "wings", as: "body", d: "M7.5 6.25C5 6.4 3.6 5.4 3.6 3.75c0-1.35.85-2.25 2-2.25 1.6 0 2.4 1.75 2.4 4.75 0-3 .8-4.75 2.4-4.75 1.15 0 2 .9 2 2.25 0 1.65-1.4 2.65-3.9 2.5Z", joined: true, stone: true },
]

/* It buzzes. */
const motion: IconMotion = {
  wings: stretch(0.85, "8px 6px"),
  body: jiggle(3, "8px 10px"),
  stripes: jiggle(3, "8px 10px"),
  eye: jiggle(3, "8px 10px"),
}

function BeeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BeeIcon }
