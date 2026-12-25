import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "bar", as: "line", d: "M3.4 3.4c2.8 3.3 5.9 6.4 9.2 9.2", cut: true, stone: true },
]

/* It shakes its head. */
const motion: IconMotion = {
  ring: jiggle(10),
  bar: jiggle(14),
}

function BanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BanIcon }
