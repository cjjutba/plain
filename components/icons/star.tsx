import { Icon, beat, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "body", d: "M6.7 2.5c.55-1.15 2.05-1.15 2.6 0l1 2.1c.2.4.5.65.95.7l2.3.35c1.25.2 1.7 1.6.8 2.5l-1.6 1.6c-.3.3-.45.7-.35 1.15l.35 2.2c.2 1.3-1 2.15-2.1 1.55l-1.95-1.05c-.45-.25-.95-.25-1.4 0l-1.95 1.05c-1.1.6-2.3-.25-2.1-1.55l.35-2.2c.1-.45-.05-.85-.35-1.15l-1.6-1.6c-.9-.9-.45-2.3.8-2.5l2.3-.35c.45-.05.75-.3.95-.7Z" },
  { part: "glint", as: "line", d: "M5.2 8c1-.15 1.65-.65 1.95-1.55", cut: true, stone: true },
]

/* It twinkles: two quick beats, the second one softer. */
const motion: IconMotion = {
  star: beat("8px 8.4px"),
  glint: beat("8px 8.4px", { delay: 40 }),
}

function StarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StarIcon }
