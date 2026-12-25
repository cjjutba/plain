import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "clothes", as: "body", d: "M3.5 6.5C3.5 4.6 4.5 3.5 6 3.75 6.75 2.3 9 2.1 10 3.5c1.6-.15 2.75 1.1 2.5 3Z", stone: true },
  { part: "basket", as: "body", d: "M2.25 6.5h11.5l-1.1 6.1c-.25 1.3-.95 1.9-2.25 1.9H5.6c-1.3 0-2-.6-2.25-1.9Z", low: true },
  { part: "holes", as: "line", d: "M6 9.25v2.5M8 9.25v2.5M10 9.25v2.5", cut: true },
]

/* The clothes are pushed down. */
const motion: IconMotion = {
  clothes: nudge(0, 0.9),
  basket: settle(0.4, { delay: 60 }),
  holes: settle(0.4, { delay: 60 }),
}

function LaundryBasketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LaundryBasketIcon }
