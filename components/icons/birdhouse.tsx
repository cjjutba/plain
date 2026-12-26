import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M12.25 5.65v4.6c0 1.35-.65 2-2 2h-4.5c-1.35 0-2-.65-2-2v-4.6", low: true, joined: true, fill: "M8 3L12.25 6.5V10.25C12.25 11.6 11.6 12.25 10.25 12.25H5.75C4.4 12.25 3.75 11.6 3.75 10.25V6.5Z" },
  { part: "roof", as: "line", d: "M2 7.25L7.3 2.35c.5-.45.95-.45 1.45 0L14 7.25" },
  { part: "hole", as: "dot", d: "M9.4 7.25a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", cut: true, stone: true },
  { part: "perch", as: "line", d: "M8 10.25v.05", cut: true },
  { part: "post", as: "line", d: "M8 12.25v2.5" },
]

/* Someone looks out. */
const resting = settle(0.3)
const motion: IconMotion = {
  box: resting,
  roof: resting,
  hole: pop(1.2, "8px 7.25px"),
  perch: resting,
  post: settle(0.1),
}

function BirdhouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BirdhouseIcon }
