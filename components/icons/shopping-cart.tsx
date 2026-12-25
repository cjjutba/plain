import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cart", as: "line", d: "M1.6 2.25h.55c.85 0 1.35.4 1.55 1.25l.25 1.1" },
  { part: "cart", as: "body", d: "M3.95 4.6h8.6c1.3 0 2 .9 1.7 2.15l-.5 2.1c-.35 1.45-1.25 2.15-2.75 2.15H7.6c-1.5 0-2.4-.7-2.7-2.15Z" },
  { part: "wheels", as: "dot", d: "M5.45 13.6a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", stone: true },
  { part: "wheels", as: "dot", d: "M10.25 13.6a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", stone: true },
]

/* It is pulled back, rolls off and comes home. */
const motion: IconMotion = {
  cart: nudge(1.6, 0),
  wheels: nudge(1.6, 0, { delay: 45 }),
}

function ShoppingCartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShoppingCartIcon }
