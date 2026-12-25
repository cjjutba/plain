import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cart", as: "line", d: "M1.25 1.75h1c.65 0 1 .3 1.1.95l1.1 7.05c.15.85.6 1.25 1.5 1.25h5.8c.85 0 1.3-.35 1.5-1.2l.5-2.1" },
  { part: "mark", as: "line", d: "M6.7 5.21l1.89 1.89 3.71 -4.2", stone: true },
  { part: "wheels", as: "body", d: "M6.65 13.6a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", low: true },
  { part: "wheels", as: "body", d: "M12.4 13.6a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", low: true },
]

/* The order is ticked off. */
const motion: IconMotion = {
  cart: nudge(0.6, 0),
  mark: draw(),
  wheels: nudge(0.6, 0),
}

function CartCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CartCheckIcon }
