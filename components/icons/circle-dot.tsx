import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "dot", as: "dot", d: "M5.9 8a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0Z", cut: true, stone: true },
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
