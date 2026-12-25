import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cart", as: "line", d: "M1.25 2h1c.75 0 1.25.4 1.4 1.15L4 5", low: true },
  { part: "cart", as: "body", d: "M4 5h9c1.1 0 1.7.8 1.45 1.85l-.6 2.4C13.5 10.45 12.8 11 11.6 11H6.9c-1.2 0-1.9-.6-2.1-1.75Z" },
  { part: "wheels", as: "dot", d: "M7.75 13.6a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
  { part: "wheels", as: "dot", d: "M12.75 13.6a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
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
