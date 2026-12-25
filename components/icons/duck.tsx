import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M8.25 7.25c0-.75-.75-1.3-.75-2.6 0-1.85 1.25-3.15 3.1-3.15 1.7 0 2.9 1.1 3.1 2.75.05.45.2.8.55 1 .4.25.3.8-.2.9-.6.15-1 .5-1 1.15 0 .8.7 1.3.7 2.9 0 2.65-1.75 4.3-4.6 4.3H6c-2.9 0-4.75-1.9-4.75-4.9 0-1.6.95-1.95 1.95-.95.8.8 1.9 1.1 3.1.8 1.25-.3 1.95-1.1 1.95-2.2Z", low: true },
  { part: "eye", as: "line", d: "M10.75 4.25h.1", cut: true },
  { part: "wing", as: "line", d: "M6 11.25c1.5.6 2.9.25 3.75-1", cut: true, stone: true },
]

/* It bobs on the water. */
const motion: IconMotion = {
  body: swing(6, "8px 13px"),
  eye: swing(6, "8px 13px"),
  wing: swing(6, "8px 13px"),
}

function DuckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DuckIcon }
