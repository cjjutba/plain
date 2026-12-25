import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M8 3L12.25 6.5L12.25 10.25C12.25 11.6 11.6 12.25 10.25 12.25L8 12.25L5.75 12.25C4.4 12.25 3.75 11.6 3.75 10.25L3.75 6.5L8 3Z", low: true },
  { part: "roof", as: "line", d: "M2 7.25L7.3 2.35c.5-.45.95-.45 1.45 0L14 7.25" },
  { part: "hole", as: "dot", d: "M9.4 7.25a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", cut: true, stone: true },
  { part: "perch", as: "line", d: "M8 10.25v.05", cut: true },
  { part: "post", as: "line", d: "M8 12.25v2.5" },
]

/* Someone looks out. */
const motion: IconMotion = {
  box: settle(0.2),
  roof: settle(0.4),
  hole: pop(1.2, "8px 7.25px"),
  perch: settle(0.2),
  post: settle(0.1),
}

function BirdhouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BirdhouseIcon }
