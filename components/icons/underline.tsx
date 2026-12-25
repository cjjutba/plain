import { Icon, draw, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M4 2.1v4.6c0 2.6 1.4 4.1 4 4.1s4-1.5 4-4.1V2.1" },
  { part: "line", as: "line", d: "M3.25 14c3.15.25 6.35.25 9.5 0", stone: true },
]

/* The letter hops and the line is drawn under it again. */
const motion: IconMotion = {
  letter: hop(1.2, "8px 10.8px"),
  line: draw(11, { delay: 60 }),
}

function UnderlineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UnderlineIcon }
