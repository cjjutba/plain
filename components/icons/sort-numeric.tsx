import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letters", as: "line", d: "M10.25 3.1L12 2v5M12 14c1.6-1 2.25-2.2 2.25-3.25a1.85 1.85 0 1 0-1.9 1.75c.7 0 1.3-.25 1.7-.75" },
  { part: "mark", as: "line", d: "M4.25 2.5V13M1.75 11l2.05 2.05c.35.35.55.35.9 0L6.75 11", stone: true },
]

/* It is put in order. */
const motion: IconMotion = {
  letters: settle(0.3),
  mark: nudge(0, 1),
}

function SortNumericIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SortNumericIcon }
