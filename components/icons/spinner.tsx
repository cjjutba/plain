import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "faint", as: "line", d: "M8 11.5v3M4.5 8h-3M5.55 10.45l-2.1 2.1M5.55 5.55l-2.1-2.1M10.45 10.45l2.1 2.1" },
  { part: "mark", as: "line", d: "M8 1.5v3M12.55 3.45l-2.1 2.1M14.5 8h-3", stone: true },
]

/* It goes round. */
const motion: IconMotion = {
  faint: turn(360, "8px 8px", { duration: 800 }),
  mark: turn(360, "8px 8px", { duration: 800 }),
}

function SpinnerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpinnerIcon }
