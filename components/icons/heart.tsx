import { Icon, beat, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "heart", as: "body", d: "M8.92 13.83c-3.94-1.2-6.85-3.27-7.33-6.33c-.36-2.27 .87-4.09 2.85-4.4c1.19-.19 2.15 .17 2.95 1.05c.49-1.09 1.3-1.72 2.48-1.91c1.98-.31 3.71 1.03 4.07 3.3c.48 3.06-1.64 5.93-5.02 8.29Z" },
  { part: "glint", as: "line", d: "M4.47 7.45c-.14-.89 .12-1.49 .74-1.74", cut: true, stone: true },
]

/* It beats twice, the second time softer. */
const motion: IconMotion = {
  heart: beat("8px 9px"),
  glint: beat("8px 9px"),
}

function HeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeartIcon }
