import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fruit", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "core", as: "body", d: "M9.5 8a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", cut: true },
  { part: "seeds", as: "line", d: "M11.14 9.3l0.42 0.17M9.3 11.14l0.17 0.42M6.7 11.14l-0.17 0.42M4.86 9.3l-0.42 0.17M4.86 6.7l-0.42 -0.17M6.7 4.86l-0.17 -0.42M9.3 4.86l0.17 -0.42M11.14 6.7l0.42 -0.17", cut: true, stone: true },
]

/* The slice turns. */
const motion: IconMotion = {
  fruit: settle(0.2),
  core: settle(0.2),
  seeds: turn(45),
}

function KiwiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KiwiIcon }
