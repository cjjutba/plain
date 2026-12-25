import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dish", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "rim", as: "line", d: "M12.25 8a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", cut: true },
  { part: "spots", as: "dot", d: "M7.75 7a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
  { part: "spots", as: "dot", d: "M10.2 8.6a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true, stone: true },
  { part: "spots", as: "dot", d: "M8 9.9a.6 .6 0 1 1 -1.2 0a.6 .6 0 1 1 1.2 0Z", cut: true, stone: true },
]

/* Something grows. */
const motion: IconMotion = {
  dish: settle(0.2),
  rim: settle(0.2),
  spots: pop(1.25),
}

function PetriDishIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PetriDishIcon }
