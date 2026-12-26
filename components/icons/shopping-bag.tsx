import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bag", as: "body", d: "M8 4.5L11.35 4.5C12.2 4.5 12.8 5 12.9 5.85L13.5 11.2C13.75 13.3 12.75 14.5 10.7 14.5L8 14.5L5.3 14.5C3.25 14.5 2.25 13.3 2.5 11.2L3.1 5.85C3.2 5 3.8 4.5 4.65 4.5L8 4.5Z", low: true, joined: true },
  { part: "handle", as: "line", d: "M5.5 4.5V4a2.5 2.5 0 0 1 5 0v.5" },
  { part: "smile", as: "line", d: "M5.5 7.25c0 1.5 1 2.5 2.5 2.5s2.5-1 2.5-2.5", cut: true, stone: true },
]

/* It swings from its handle and dies down. */
const motion: IconMotion = {
  bag: swing(9, "8px 1.75px"),
  handle: swing(9, "8px 1.75px"),
  smile: swing(9, "8px 1.75px", { delay: 40 }),
}

function ShoppingBagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShoppingBagIcon }
