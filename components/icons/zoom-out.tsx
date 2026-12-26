import { Icon, pop, stretch, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M11.17 11.17L14.5 14.5" },
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M5 7h4", cut: true, stone: true },
]

/* The glass steps back and the minus draws in. */
const going = pop(0.92, "7px 7px")
const motion: IconMotion = {
  lens: going,
  mark: [going, stretch(0.65, "7px 7px", { delay: 50 })],
  handle: [going, trail(going, 6, "7px 7px")],
}

function ZoomOutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ZoomOutIcon }
