import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "body", d: "M7.1 4.5h1.8c.68 0 1.1 .42 1.1 1.1v4.8c0 .68-.42 1.1-1.1 1.1h-1.8c-.68 0-1.1-.42-1.1-1.1v-4.8c0-.68 .42-1.1 1.1-1.1Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M6.25 8h3.5", cut: true },
  { part: "field", as: "line", d: "M6.5 1.75C3.5 2 1.75 4.4 1.75 8s1.75 6 4.75 6.25M9.5 1.75C12.5 2 14.25 4.4 14.25 8s-1.75 6-4.75 6.25", stone: true },
]

/* The field pulses. */
const motion: IconMotion = {
  bar: settle(0.1),
  seam: settle(0.1),
  field: stretch(1.08),
}

function MagneticFieldIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MagneticFieldIcon }
