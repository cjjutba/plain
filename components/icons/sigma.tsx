import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M12.5 4.75V3.5c0-.65-.35-1-1-1H4.4c-.6 0-.8.45-.4.9l4 4.6-4 4.6c-.4.45-.2.9.4.9h7.1c.65 0 1-.35 1-1v-1.25", stone: true },
]

/* It is drawn in one go. */
const motion: IconMotion = {
  sign: draw(),
}

function SigmaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SigmaIcon }
