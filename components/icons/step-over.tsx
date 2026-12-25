import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M1.75 9.25C2.3 5.8 4.7 3.5 7.9 3.5c2.6 0 4.6 1.4 5.7 3.7M15.84 3.5L14.04 7.03Q13.8 7.75 13.18 7.31L9.65 5.51" },
  { part: "dot", as: "dot", d: "M9.5 12.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", stone: true },
]

/* It jumps over the dot. */
const motion: IconMotion = {
  arrow: draw(),
  dot: pop(1.25, "8px 12.75px"),
}

function StepOverIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StepOverIcon }
