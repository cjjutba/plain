import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "slice", as: "body", d: "M3.1 5.25h9.8L8.95 13.8c-.4.85-1.5.85-1.9 0Z", low: true },
  { part: "toppings", as: "body", d: "M7.85 7.5a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", cut: true },
  { part: "toppings", as: "line", d: "M9.25 8.5h.1M8 11h.1", cut: true },
  { part: "crust", as: "body", d: "M1.75 3.9C5.4 1 10.6 1 14.25 3.9c.6.45.6 1.05.2 1.45-.4.45-1 .45-1.6.05-2.9-1.95-6.8-1.95-9.7 0-.6.4-1.2.4-1.6-.05-.4-.4-.4-1 .2-1.45Z", over: true, stone: true },
]

/* The slice is pulled away. */
const motion: IconMotion = {
  slice: nudge(0, 1.2),
  crust: nudge(0, 1.2),
  toppings: nudge(0, 1.2, { delay: 40 }),
}

function PizzaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PizzaIcon }
