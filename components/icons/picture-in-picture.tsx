import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4.25 2.5h7.5c1.85 0 2.75.9 2.75 2.75v1.9H9.4c-1.35 0-2.05.7-2.05 2.05v4.3h-3.1c-1.85 0-2.75-.9-2.75-2.75v-5.5C1.5 3.4 2.4 2.5 4.25 2.5Z", low: true, filled: true },
  { part: "screen", as: "line", d: "M7 13.5H4.25C2.4 13.5 1.5 12.6 1.5 10.75v-5.5C1.5 3.4 2.4 2.5 4.25 2.5h7.5c1.85 0 2.75.9 2.75 2.75V7", lined: true },
  { part: "small", as: "body", d: "M10 8.75h3c.93 0 1.5 .57 1.5 1.5v1.75c0 .93-.57 1.5-1.5 1.5h-3c-.93 0-1.5-.57-1.5-1.5v-1.75c0-.93 .57-1.5 1.5-1.5Z", stone: true },
]

/* The small screen slides into its corner. */
const motion: IconMotion = {
  screen: settle(0.25),
  small: nudge(-1.2, -1.2),
}

function PictureInPictureIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PictureInPictureIcon }
