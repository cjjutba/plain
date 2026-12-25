import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M6.6 1.95c.95-.45 1.85-.45 2.8 0l3 1.4c1.1.5 1.6 1.3 1.6 2.5v3.4c0 1.6-.7 2.7-2.1 3.5l-2.2 1.2c-1.2.65-2.2.65-3.4 0l-2.2-1.2C2.7 11.95 2 10.85 2 9.25v-3.4c0-1.2.5-2 1.6-2.5Z" },
  { part: "seam", as: "line", d: "M2.4 5.1l4.1 2c1 .5 2 .5 3 0l4.1-2", cut: true },
  { part: "tape", as: "line", d: "M8 7.6v6.3", cut: true, stone: true },
]

/* The lid lifts off, drops back and the box takes the knock. */
const motion: IconMotion = {
  box: hop(1.1, "8px 14px"),
  seam: hop(1.4, "8px 14px"),
  tape: hop(1.4, "8px 14px"),
}

function BoxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoxIcon }
