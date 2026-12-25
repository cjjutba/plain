import { Icon, pop, shift, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true },
  { part: "mark", as: "line", d: "M5 7h4", cut: true, stone: true },
  { part: "handle", as: "line", d: "M10.9 10.9l3.6 3.6" },
]

/* The glass steps back and the minus draws in. */
const motion: IconMotion = {
  lens: pop(0.92, "7px 7px"),
  mark: stretch(0.6, "7px 7px", { delay: 50 }),
  handle: shift(-0.5, -0.5),
}

function ZoomOutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ZoomOutIcon }
