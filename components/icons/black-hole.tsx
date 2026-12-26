import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hole", as: "dot", d: "M10.6 8a2.6 2.6 0 1 1 -5.2 0a2.6 2.6 0 1 1 5.2 0Z", stone: true },
  { part: "disc", as: "line", d: "M12.1 5.2c1.6.35 2.4.95 2.4 1.8 0 1.7-3.1 3.75-7 4.6-3.2.7-5.7.4-6-.8-.2-.75.55-1.7 2-2.65" },
  { part: "arc", as: "line", d: "M4.4 5.1a4.6 4.6 0 0 1 7-.5M11.6 10.9a4.6 4.6 0 0 1-1.4 1.2", low: true, joined: true },
]

/* It pulls everything in. */
const motion: IconMotion = {
  hole: pop(0.9),
  disc: swing(10),
  arc: swing(-10),
}

function BlackHoleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BlackHoleIcon }
