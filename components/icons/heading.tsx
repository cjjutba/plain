import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M4 2.5v11M12 2.5v11" },
  { part: "bar", as: "line", d: "M4 8h8", stone: true },
]

/* The letter grows. */
const motion: IconMotion = {
  letter: pop(1.1),
  bar: stretch(0.6),
}

function HeadingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeadingIcon }
