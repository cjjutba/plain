import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M4 2.5v11M12 2.5v11", joined: true },
  { part: "bar", as: "line", d: "M4 8h8", stone: true },
]

/* The letter stretches up and settles. */
const motion: IconMotion = {
  letter: stretchY(1.13),
}

function HeadingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeadingIcon }
