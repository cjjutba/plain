import { Icon, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "duck", as: "body", d: "M5.5 1.75c1.85 0 3 1.2 3 2.9 0 .9-.25 1.5-.5 2.1h3.25c.9 0 1.6-.4 2-1.25.6.8.9 1.75.9 2.75 0 2.75-1.9 4.25-5 4.25H7c-3 0-4.75-1.35-4.75-3.4 0-1.25.5-2.1 1.25-2.85C2.8 5.75 2.5 5.4 2.5 4.65c0-1.7 1.15-2.9 3-2.9Z", low: true, joined: true },
  { part: "eye", as: "line", d: "M5.75 4.25h.1", cut: true },
  { part: "beak", as: "line", d: "M2.4 5.25H1.25" },
  { part: "wing", as: "line", d: "M7.75 9.25c.9.6 2.1.6 3 0", cut: true, stone: true },
  { part: "water", as: "line", d: "M2.5 14.5h11" },
]

/* It bobs on the water. */
const motion: IconMotion = {
  duck: swing(5, "8px 12px"),
  eye: swing(5, "8px 12px"),
  beak: swing(5, "8px 12px"),
  wing: swing(5, "8px 12px"),
  water: stretch(0.86, "8px 14.5px"),
}

function RubberDuckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RubberDuckIcon }
