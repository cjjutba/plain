import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M2 13.5h3.4c.3 0 .4-.3.2-.5C3.8 11.5 2.75 9.5 2.75 7.35a5.25 5.25 0 0 1 10.5 0C13.25 9.5 12.2 11.5 10.4 13c-.2.2-.1.5.2.5H14", stone: true },
]

/* It takes a bow. */
const motion: IconMotion = {
  mark: stretchY(0.88, "8px 13.5px"),
}

function OmegaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OmegaIcon }
