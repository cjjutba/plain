import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M12.5 1.75H6.25a2.75 2.75 0 0 0 0 5.5H7.5M7.5 1.75v8M10.75 1.75v8" },
  { part: "mark", as: "line", d: "M2 13h11.75", stone: true },
  { part: "mark", as: "line", d: "M12.25 11L13.8 12.55Q14.41 13 13.8 13.45L12.25 15", stone: true },
]

/* It is read from the left. */
const motion: IconMotion = {
  letter: settle(0.2),
  mark: nudge(0.9, 0),
}

function TextLeftToRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextLeftToRightIcon }
