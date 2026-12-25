import { Icon, beat, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "drop", as: "body", d: "M8 1.5C11 4.4 13 6.8 13 9.35C13 12.4 10.8 14.5 8 14.5C5.2 14.5 3 12.4 3 9.35C3 6.8 5 4.4 8 1.5Z", low: true },
  { part: "mark", as: "line", d: "M8 7.5v4M6 9.5h4", cut: true, stone: true },
]

/* A drop helps. */
const motion: IconMotion = {
  drop: nudge(0, 0.9),
  mark: beat("8px 9.5px"),
}

function DropletPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DropletPlusIcon }
