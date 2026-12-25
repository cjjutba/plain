import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "dot", as: "dot", d: "M10 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", cut: true, stone: true },
]

/* The centre beats once and the ring feels it. */
const motion: IconMotion = {
  dot: pop(0.55),
  ring: pop(0.95, "8px 8px", { delay: 60 }),
}

function CircleDotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleDotIcon }
