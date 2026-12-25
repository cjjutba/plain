import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "zero", as: "body", d: "M4.4 1.75h.2c1.18 0 1.9 .72 1.9 1.9v1.45c0 1.18-.72 1.9-1.9 1.9h-.2c-1.18 0-1.9-.72-1.9-1.9v-1.45c0-1.18 .72-1.9 1.9-1.9Z" },
  { part: "zero", as: "body", d: "M11.4 9h.2c1.18 0 1.9 .72 1.9 1.9v1.45c0 1.18-.72 1.9-1.9 1.9h-.2c-1.18 0-1.9-.72-1.9-1.9v-1.45c0-1.18 .72-1.9 1.9-1.9Z" },
  { part: "one", as: "line", d: "M9.75 3l1.75-1.25V7M2.75 10.25L4.5 9v5.25", stone: true },
]

/* The bits flip. */
const motion: IconMotion = {
  zero: stretch(0.6),
  one: nudge(0, -0.7, { delay: 60 }),
}

function BinaryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BinaryIcon }
