import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M4.25 1.5h3.5c1.71 0 2.75 1.05 2.75 2.75v3.5c0 1.71-1.04 2.75-2.75 2.75h-3.5c-1.7 0-2.75-1.04-2.75-2.75v-3.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "front", as: "body", d: "M8.25 5.5h3.5c1.71 0 2.75 1.05 2.75 2.75v3.5c0 1.71-1.04 2.75-2.75 2.75h-3.5c-1.7 0-2.75-1.04-2.75-2.75v-3.5c0-1.7 1.05-2.75 2.75-2.75Z", over: true, stone: true },
]

/* The copy peels off the sheet behind it and they clap back together. */
const motion: IconMotion = {
  back: nudge(-0.8, -0.8),
  front: nudge(1, 1),
}

function CopyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CopyIcon }
