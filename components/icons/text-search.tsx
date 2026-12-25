import { Icon, drift, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 7.5h3.75M1.5 12h3.75" },
  { part: "mark", as: "line", d: "M12.5 9.5a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0ZM11.8 11.3l2.45 2.45", stone: true },
]

/* It looks for a word. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: drift(0.7),
}

function TextSearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextSearchIcon }
