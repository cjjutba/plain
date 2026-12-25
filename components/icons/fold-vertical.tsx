import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.5 8h2.25M6.9 8h2.25M12.25 8h2.25" },
  { part: "up", as: "line", d: "M8 1.5v3.4M6 3.25l2 2 2-2" },
  { part: "down", as: "line", d: "M8 14.5v-3.4M6 12.75l2-2 2 2", stone: true },
]

/* It folds up. */
const motion: IconMotion = {
  line: settle(0.1),
  up: nudge(0, 0.8),
  down: nudge(0, -0.8),
}

function FoldVerticalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FoldVerticalIcon }
