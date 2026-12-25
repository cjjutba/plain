import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wings", as: "body", d: "M6.5 6.9L3.1 4.4c-.9-.65-1.6-.25-1.6.85v5.5c0 1.1.7 1.5 1.6.85l3.4-2.5Z", low: true },
  { part: "wings", as: "body", d: "M9.5 6.9l3.4-2.5c.9-.65 1.6-.25 1.6.85v5.5c0 1.1-.7 1.5-1.6.85L9.5 9.1Z", low: true },
  { part: "knot", as: "body", d: "M7.5 5.75h1c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-1c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", over: true, stone: true },
]

/* The two wings are pulled tight. */
const motion: IconMotion = {
  wings: stretch(0.85),
  knot: pop(1.12),
}

function BowTieIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BowTieIcon }
