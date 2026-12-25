import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bag", as: "body", d: "M4.9 4.9h6.2c1.2 0 1.95.65 2.1 1.85l.4 3.1c.4 2.85-1.05 4.4-3.9 4.4H6.3c-2.85 0-4.3-1.55-3.9-4.4l.4-3.1c.15-1.2.9-1.85 2.1-1.85Z" },
  { part: "handle", as: "line", d: "M5.4 4.9c0-2 .95-3.2 2.6-3.2s2.6 1.2 2.6 3.2" },
  { part: "smile", as: "line", d: "M5.6 8c.6 1.3 1.4 1.9 2.4 1.9s1.8-.6 2.4-1.9", cut: true, stone: true },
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
