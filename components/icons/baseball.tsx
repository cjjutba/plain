import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "seams", as: "line", d: "M4.2 3.1c1.9 2.8 1.9 7 0 9.8M11.8 3.1c-1.9 2.8-1.9 7 0 9.8", cut: true, joined: true, stone: true },
  { part: "seams", as: "line", d: "M5 6.25l1.4-.35M5 9.75l1.4.35M11 6.25l-1.4-.35M11 9.75l-1.4.35", cut: true, joined: true, stone: true },
]

/* It spins. */
const motion: IconMotion = {
  ball: turn(180),
  seams: turn(180),
}

function BaseballIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BaseballIcon }
