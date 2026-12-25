import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shield", as: "body", d: "M6.9 1.9c.75-.35 1.45-.35 2.2 0l2.8 1.15c1.05.45 1.6 1.25 1.6 2.4v1.8c0 3.1-1.4 5.2-4.2 6.6-.9.45-1.7.45-2.6 0-2.8-1.4-4.2-3.5-4.2-6.6v-1.8c0-1.15.55-1.95 1.6-2.4Z" },
  { part: "tick", as: "line", d: "M5.6 7.9c.8.4 1.3.95 1.65 1.75.65-1.75 1.7-3.1 3.35-4.2", cut: true, stone: true },
]

/* It takes a knock, gives a little and stands firm. */
const motion: IconMotion = {
  shield: pop(0.86),
  tick: draw(8),
}

function ShieldIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShieldIcon }
