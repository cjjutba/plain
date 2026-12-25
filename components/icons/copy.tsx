import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M4.75 1.75h3.5c1.8 0 3 1.2 3 3v1.5c0 2.84-1.66 4.5-4.5 4.5h-.5c-2.83 0-4.5-1.66-4.5-4.5v-1.5c0-1.8 1.2-3 3-3Z" },
  { part: "front", as: "body", d: "M8.25 5.25h3c1.8 0 3 1.2 3 3v1.75c0 2.68-1.57 4.25-4.25 4.25h-.5c-2.68 0-4.25-1.57-4.25-4.25v-1.75c0-1.8 1.2-3 3-3Z", over: true, stone: true },
]

/* The copy peels off the sheet behind it and they clap back together. */
const motion: IconMotion = {
  back: shift(-0.8, -0.8),
  front: shift(1, 1),
}

function CopyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CopyIcon }
