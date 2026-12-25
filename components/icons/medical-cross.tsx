import { Icon, beat, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cross", as: "body", d: "M6.75 1.5h2.5c.65 0 1 .35 1 1v3.25h3.25c.65 0 1 .35 1 1v2.5c0 .65-.35 1-1 1h-3.25v3.25c0 .65-.35 1-1 1h-2.5c-.65 0-1-.35-1-1v-3.25H2.5c-.65 0-1-.35-1-1v-2.5c0-.65.35-1 1-1h3.25V2.5c0-.65.35-1 1-1Z", stone: true },
]

/* It beats once. */
const motion: IconMotion = {
  cross: beat(),
}

function MedicalCrossIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MedicalCrossIcon }
