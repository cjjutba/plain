import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M9.58 3.55A5.1 5.1 0 0 1 13.05 9.11M15.25 7.33L13.54 8.71Q13.03 9.27 12.65 8.62L11.27 6.91", stone: true },
  { part: "mark", as: "line", d: "M11.41 12.19A5.1 5.1 0 0 1 4.86 12.42M5.3 15.21L4.96 13.05Q4.73 12.33 5.49 12.32L7.65 11.98" },
  { part: "mark", as: "line", d: "M3.01 9.46A5.1 5.1 0 0 1 6.09 3.67M3.45 2.66L5.5 3.44Q6.23 3.61 5.86 4.26L5.08 6.31" },
]

/* It goes round. */
const motion: IconMotion = {
  mark: turn(360, "8px 8.4px", { duration: 900 }),
}

function CycleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CycleIcon }
