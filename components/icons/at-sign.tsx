import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tail", as: "line", d: "M10.75 5.25V8.9c0 1.1.65 1.85 1.7 1.85 1.25 0 2.05-1.1 2.05-2.75A6.5 6.5 0 1 0 11.5 13.52" },
  { part: "letter", as: "line", d: "M10.75 8a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", joined: true, stone: true },
]

/* It winds back and turns once round. */
const motion: IconMotion = {
  tail: turn(360),
  letter: turn(360),
}

function AtSignIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AtSignIcon }
