import { Icon, pop, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M11.17 11.17L14.5 14.5" },
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M7 5v4M5 7h4", cut: true, stone: true },
]

/* The glass comes closer and the plus grows with it. */
const coming = pop(1.08, "7px 7px")
const motion: IconMotion = {
  lens: coming,
  mark: [coming, pop(1.25, "7px 7px", { delay: 50 })],
  handle: [coming, trail(coming, 6, "7px 7px")],
}

function ZoomInIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ZoomInIcon }
