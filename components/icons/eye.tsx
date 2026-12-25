import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "eye", as: "body", d: "M8 3.25c2.7 0 4.65 1.15 6 3.3.6.95.6 1.95 0 2.9-1.35 2.15-3.3 3.3-6 3.3s-4.65-1.15-6-3.3c-.6-.95-.6-1.95 0-2.9 1.35-2.15 3.3-3.3 6-3.3Z" },
  { part: "pupil", as: "dot", d: "M6 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z", cut: true, stone: true },
]

/* One blink. The lids meet over the pupil and spring open wide. */
const motion: IconMotion = {
  eye: stretchY(0.15, "8px 8.6px"),
  pupil: stretchY(0.1, "8px 8.6px"),
}

function EyeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EyeIcon }
