import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M14.9 11.2C14.9 12.07 14.48 12.28 13.78 11.76L9.92 8.84C9.22 8.32 9.22 7.68 9.92 7.16L13.78 4.24C14.48 3.72 14.9 3.93 14.9 4.8Z", low: true },
  { part: "front", as: "body", d: "M7.4 11.2C7.4 12.07 6.98 12.28 6.28 11.76L2.42 8.84C1.72 8.32 1.72 7.68 2.42 7.16L6.28 4.24C6.98 3.72 7.4 3.93 7.4 4.8Z", stone: true },
]

/* The two arrows dart back. */
const motion: IconMotion = {
  back: nudge(-1.2, 0, { delay: 60 }),
  front: nudge(-1.2, 0),
}

function RewindIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RewindIcon }
