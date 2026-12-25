import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "moon", as: "body", d: "M6.9 2c.55-.15.95.35.7.9C5.9 6.7 9.3 10.1 13.1 8.4c.55-.25 1.05.15.9.7-.75 3.1-3.25 5.15-6.3 5.15-3.5 0-6.2-2.7-6.2-6.2 0-3.05 2.1-5.3 5.4-6.05Z" },
  { part: "star", as: "line", d: "M12 1.75v3M10.5 3.25h3", stone: true },
]

/* The moon rocks back and the star goes out and comes on again. */
const motion: IconMotion = {
  moon: swing(-11),
  star: pop(0.15, "12.4px 3.7px", { delay: 80 }),
}

function MoonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoonIcon }
