import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "play", as: "body", d: "M3.4 3.7C3.4 2.09 4.25 1.6 5.64 2.41L12.96 6.69C14.35 7.5 14.35 8.5 12.96 9.31L5.64 13.59C4.25 14.4 3.4 13.91 3.4 12.3Z", stone: true },
]

/* It draws back, leans into the start and springs home. */
const motion: IconMotion = {
  play: nudge(1.5, 0),
}

function PlayIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlayIcon }
