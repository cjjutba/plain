import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h5.5M1.5 8h5M1.5 13h13" },
  { part: "mark", as: "body", d: "M11.75 1.75C12.27 4.01 12.74 4.48 15 5C12.74 5.52 12.27 5.99 11.75 8.25C11.23 5.99 10.76 5.52 8.5 5C10.76 4.48 11.23 4.01 11.75 1.75Z", stone: true },
]

/* The words write themselves. */
const motion: IconMotion = {
  rows: settle(0.3),
  mark: turn(90, "11.75px 5px"),
}

function TextSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextSparkleIcon }
