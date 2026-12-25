import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M2.5 4.5V4c0-1 .5-1.5 1.5-1.5h7.5c1 0 1.5.5 1.5 1.5v.5M7.75 2.5l-2 11M4 13.5h3.5" },
  { part: "mark", as: "line", d: "M10.35 9.6l3.8 3.8M14.15 9.6l-3.8 3.8", stone: true },
]

/* The style is taken off. */
const motion: IconMotion = {
  letter: settle(0.4),
  mark: jiggle(10, "12.25px 11.5px"),
}

function ClearFormattingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClearFormattingIcon }
