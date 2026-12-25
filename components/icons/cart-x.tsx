import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cart", as: "line", d: "M1.25 1.75h1c.65 0 1 .3 1.1.95l1.1 7.05c.15.85.6 1.25 1.5 1.25h5.8c.85 0 1.3-.35 1.5-1.2l.5-2.1" },
  { part: "mark", as: "line", d: "M7.75 3.25l3.5 3.5M11.25 3.25l-3.5 3.5", stone: true },
  { part: "wheels", as: "body", d: "M6.65 13.6a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", low: true },
  { part: "wheels", as: "body", d: "M12.4 13.6a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", low: true },
]

/* It is taken out. */
const motion: IconMotion = {
  cart: nudge(0.6, 0),
  mark: jiggle(10, "9.5px 5px"),
  wheels: nudge(0.6, 0),
}

function CartXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CartXIcon }
