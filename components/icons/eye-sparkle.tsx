import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "eye", as: "body", d: "M8 3.5c2.75 0 4.85 1.3 6.2 3.3.55.8.55 1.6 0 2.4-1.35 2-3.45 3.3-6.2 3.3s-4.85-1.3-6.2-3.3c-.55-.8-.55-1.6 0-2.4C3.15 4.8 5.25 3.5 8 3.5Z", low: true },
  { part: "mark", as: "body", d: "M8 5C8.48 7.09 8.91 7.52 11 8C8.91 8.48 8.48 8.91 8 11C7.52 8.91 7.09 8.48 5 8C7.09 7.52 7.52 7.09 8 5Z", cut: true, stone: true },
]

/* It sees more. */
const motion: IconMotion = {
  eye: settle(0.3),
  mark: turn(90),
}

function EyeSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EyeSparkleIcon }
