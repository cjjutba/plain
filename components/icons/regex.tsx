import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dot", as: "body", d: "M2.9 10.5h1.2c.56 0 .9 .34 .9 .9v1.2c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-1.2c0-.56 .34-.9 .9-.9Z" },
  { part: "star", as: "line", d: "M10.5 2.5l0 8", stone: true },
  { part: "star", as: "line", d: "M13.96 4.5l-6.93 4", stone: true },
  { part: "star", as: "line", d: "M13.96 8.5l-6.93-4", stone: true },
]

/* The star makes a small turn. */
const motion: IconMotion = {
  dot: settle(0.5),
  star: turn(60, "10.5px 6.5px"),
}

function RegexIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RegexIcon }
