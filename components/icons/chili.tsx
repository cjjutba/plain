import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pepper", as: "body", d: "M9.5 5.25c.9-.95 3.6-.85 4.4.3 1 1.45-.4 4.6-2.9 6.5-2.7 2.05-6.2 2.7-9 1.6-.6-.25-.5-.85.1-.95 3.9-.5 6-2.6 6.6-5.8.1-.65.35-1.2.8-1.65Z", low: true, joined: true },
  { part: "stem", as: "line", d: "M11.75 4.6c0-1.5.6-2.5 1.9-3.1", stone: true },
  { part: "shine", as: "line", d: "M11.75 7.75c-.4 1.1-1.05 2-2 2.75", cut: true },
]

/* It is hot, so it shakes. */
const motion: IconMotion = {
  pepper: jiggle(6, "12px 5px"),
  stem: jiggle(6, "12px 5px"),
  shine: jiggle(6, "12px 5px"),
}

function ChiliIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChiliIcon }
