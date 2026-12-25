import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "moon", as: "body", d: "M7.2 1.95c.75-.2 1.2.45.85 1.15C6.4 6.4 9.2 9.8 12.75 9c.8-.2 1.35.4 1.05 1.15-.9 2.5-3 4.1-5.85 4.1-3.8 0-6.2-2.4-6.2-6.1 0-3.2 2.15-5.6 5.45-6.2Z" },
  { part: "star", as: "dot", d: "M10.7 4.3a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z", stone: true },
]

/* The moon rocks back and the star goes out and comes on again. */
const motion: IconMotion = {
  moon: swing(-11),
  star: pop(0.15, "12px 4.3px", { delay: 80 }),
}

function MoonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoonIcon }
