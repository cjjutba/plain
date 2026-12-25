import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "body", d: "M8.75 2.2L14 7.6c.5 .5 .3 1.15-.4 1.15l-2.35 0l0 4c0 .8-.45 1.25-1.25 1.25l-4 0c-.8 0-1.25-.45-1.25-1.25l0-4l-2.35 0c-.7 0-.9-.65-.4-1.15L7.25 2.2c.5-.5 1-.5 1.5 0Z", stone: true },
]

/* It pushes up. */
const motion: IconMotion = {
  arrow: nudge(0, -1.1),
}

function ArrowBigUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowBigUpIcon }
