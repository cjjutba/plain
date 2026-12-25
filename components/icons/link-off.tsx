import { Icon, pop, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4.44 6.69l-1.12 1.12a3.45 3.45 0 0 0 4.87 4.87l1.12-1.12" },
  { part: "right", as: "line", d: "M6.69 4.44l1.12-1.12a3.45 3.45 0 0 1 4.87 4.87l-1.12 1.12" },
  { part: "sparks", as: "line", d: "M4.5 1.5v1.75M1.5 4.5h1.75M11.5 14.5v-1.75M14.5 11.5h-1.75", stone: true },
]

/* The two halves come apart. */
const motion: IconMotion = {
  left: shift(-0.9, 0.9),
  right: shift(0.9, -0.9),
  sparks: pop(1.12),
}

function LinkOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LinkOffIcon }
