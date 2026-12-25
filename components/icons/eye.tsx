import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "eye", as: "body", d: "M8 3.5c2.75 0 4.85 1.3 6.2 3.3.55.8.55 1.6 0 2.4-1.35 2-3.45 3.3-6.2 3.3s-4.85-1.3-6.2-3.3c-.55-.8-.55-1.6 0-2.4C3.15 4.8 5.25 3.5 8 3.5Z", low: true },
  { part: "pupil", as: "body", d: "M8.55 5.6A2.45 2.45 0 1 0 10.4 7.45 1.55 1.55 0 0 1 8.55 5.6Z", cut: true, stone: true },
]

/* One blink. The lids meet over the pupil and spring open wide. */
const motion: IconMotion = {
  eye: stretchY(0.12, "8px 8.5px"),
  pupil: stretchY(0.1, "8px 8.5px"),
}

function EyeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EyeIcon }
