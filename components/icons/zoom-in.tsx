import { Icon, pop, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true },
  { part: "mark", as: "line", d: "M7 5v4M5 7h4", cut: true, stone: true },
  { part: "handle", as: "line", d: "M10.9 10.9l3.6 3.6" },
]

/* The glass comes closer and the plus grows with it. */
const motion: IconMotion = {
  lens: pop(1.08, "7px 7px"),
  mark: pop(1.3, "7px 7px", { delay: 50 }),
  handle: shift(0.5, 0.5),
}

function ZoomInIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ZoomInIcon }
