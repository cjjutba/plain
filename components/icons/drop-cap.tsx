import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M1.5 9.25L4.6 2h.5l3.1 7.25M2.5 7h4.7", stone: true },
  { part: "rows", as: "line", d: "M10.75 2.5h3.75M10.75 6h3.75M10.75 9.5h3.75M1.5 13.25h13" },
]

/* The first letter grows. */
const motion: IconMotion = {
  letter: pop(1.12, "4.85px 9.25px"),
  rows: settle(0.2),
}

function DropCapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DropCapIcon }
