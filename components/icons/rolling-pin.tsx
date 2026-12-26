import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handles", as: "body", d: "M13.66 2.34l0 0c.44 .44 .44 .98 0 1.41l-.71 .71c-.44 .44-.98 .44-1.41 0l0 0c-.44-.44-.44-.98 0-1.41l.71-.71c.44-.44 .98-.44 1.41 0Z", joined: true, stone: true },
  { part: "handles", as: "body", d: "M4.46 11.54l0 0c.44 .44 .44 .98 0 1.41l-.71 .71c-.44 .44-.98 .44-1.41 0l0 0c-.44-.44-.44-.98 0-1.41l.71-.71c.44-.44 .98-.44 1.41 0Z", joined: true, stone: true },
  { part: "pin", as: "body", d: "M10.65 3.58l1.77 1.77c.66 .66 .66 1.46 0 2.12l-4.95 4.95c-.66 .66-1.46 .66-2.12 0l-1.77-1.77c-.66-.66-.66-1.46 0-2.12l4.95-4.95c.66-.66 1.46-.66 2.12 0Z", low: true },
  { part: "shine", as: "line", d: "M9.41 5.88l-1.59 1.59", cut: true },
]

/* It rolls over the dough. */
const motion: IconMotion = {
  handles: nudge(1, -1),
  pin: nudge(1, -1),
  shine: nudge(1, -1),
}

function RollingPinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RollingPinIcon }
