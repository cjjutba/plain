import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "play", as: "body", d: "M3.5 5c0-2.4 1.85-3.4 3.9-2.2l4.7 2.75c2.2 1.3 2.2 3.6 0 4.9L7.4 13.2C5.35 14.4 3.5 13.4 3.5 11Z" },
  { part: "glint", as: "line", d: "M6.2 6.4v3.2", cut: true, stone: true },
]

/* It draws back, leans into the start and springs home. */
const motion: IconMotion = {
  play: nudge(1.5, 0),
  glint: nudge(1.8, 0),
}

function PlayIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlayIcon }
