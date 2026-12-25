import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M11 3.1a6 6 0 1 1-6 0" },
  { part: "bar", as: "line", d: "M8 1.5V7.5", stone: true },
]

/* The bar is pressed in, and the ring answers. */
const motion: IconMotion = {
  ring: pop(0.94, "8px 8.5px", { delay: 70 }),
  bar: settle(1.3),
}

function PowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PowerIcon }
