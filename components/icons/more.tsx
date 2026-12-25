import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "first", as: "dot", d: "M4.1 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
  { part: "second", as: "dot", d: "M9.1 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", stone: true },
  { part: "third", as: "dot", d: "M14.1 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
]

/* The dots hop in turn. */
const motion: IconMotion = {
  first: hop(2, "3.25px 9.3px"),
  second: hop(2, "8px 9.3px", { delay: 70 }),
  third: hop(2, "12.75px 9.3px", { delay: 140 }),
}

function MoreIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoreIcon }
