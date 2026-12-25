import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "body", d: "M13.8 8.75L8.4 14c-.5 .5-1.15 .3-1.15-.4l0-2.35l-4 0c-.8 0-1.25-.45-1.25-1.25l0-4c0-.8 .45-1.25 1.25-1.25l4 0l0-2.35c0-.7 .65-.9 1.15-.4L13.8 7.25c.5 .5 .5 1 0 1.5Z", stone: true },
]

/* It pushes to the right. */
const motion: IconMotion = {
  arrow: nudge(1.1, 0),
}

function ArrowBigRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowBigRightIcon }
