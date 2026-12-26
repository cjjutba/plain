import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bow", as: "line", d: "M4.5 1.75C10.25 2.5 13.5 5.75 14.25 11.5" },
  { part: "string", as: "line", d: "M4.5 1.75l9.75 9.75", low: true, joined: true },
  { part: "arrow", as: "line", d: "M1.75 14.25L13.75 2.25M10.46 2L13.36 2Q14.11 1.89 14 2.64L14 5.54M1.75 11.5v2.75H4.5", joined: true, stone: true },
]

/* The bow is drawn, bends and springs back. */
const bending = pop(0.96, "9.4px 6.6px")
const motion: IconMotion = {
  bow: bending,
  string: bending,
  arrow: nudge(-0.6, 0.6),
}

function BowArrowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BowArrowIcon }
