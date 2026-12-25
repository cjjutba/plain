import { Icon, draw, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M4 1.75V6.5a4 4 0 0 0 8 0V1.75" },
  { part: "line", as: "line", d: "M3 13.75h10", stone: true },
]

/* The letter hops and the line is drawn under it again. */
const motion: IconMotion = {
  letter: hop(1.2, "8px 10.8px"),
  line: draw({ delay: 60 }),
}

function UnderlineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UnderlineIcon }
