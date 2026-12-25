import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letters", as: "line", d: "M9.5 7l2-5h.5l2 5M10.2 5.35h3.1M9.75 9.5h3.9c.3 0 .45.3.25.55l-3.6 3.4c-.25.25-.1.55.2.55h3.75" },
  { part: "mark", as: "line", d: "M4.25 2.5V13M1.75 11l2.05 2.05c.35.35.55.35.9 0L6.75 11", stone: true },
]

/* It is put in order. */
const motion: IconMotion = {
  letters: settle(0.3),
  mark: nudge(0, 1),
}

function SortAlphabeticalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SortAlphabeticalIcon }
