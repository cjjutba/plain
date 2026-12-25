import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M1.1 4.8C1.1 3.93 1.52 3.72 2.22 4.24L6.08 7.16C6.78 7.68 6.78 8.32 6.08 8.84L2.22 11.76C1.52 12.28 1.1 12.07 1.1 11.2Z", low: true },
  { part: "front", as: "body", d: "M8.6 4.8C8.6 3.93 9.02 3.72 9.72 4.24L13.58 7.16C14.28 7.68 14.28 8.32 13.58 8.84L9.72 11.76C9.02 12.28 8.6 12.07 8.6 11.2Z", stone: true },
]

/* The two arrows dart ahead. */
const motion: IconMotion = {
  back: nudge(1.2, 0, { delay: 60 }),
  front: nudge(1.2, 0),
}

function FastForwardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FastForwardIcon }
