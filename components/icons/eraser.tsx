import { Icon, draw, scribble, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "eraser", as: "body", d: "M11.32 2.36l1.63 1.63c.81 .81 .81 1.8 0 2.6l-4.88 4.88c-.81 .81-1.8 .81-2.6 0l-1.63-1.63c-.81-.81-.81-1.8 0-2.6l4.88-4.88c.81-.81 1.8-.81 2.6 0Z", low: true },
  { part: "eraser", as: "line", d: "M5.62 5.45l4.23 4.23", lined: true },
  { part: "eraser", as: "body", d: "M10.01 1.06m1.3 1.3l1.63 1.63c.88 .88 .88 1.72 0 2.6l-3.09 3.09l-4.23-4.23l3.09-3.09c.88-.88 1.72-.88 2.6 0Z", over: true, filled: true },
  { part: "ground", as: "line", d: "M8.5 14.5h6", stone: true },
]

/* It rubs back and forth over the line. */
const motion: IconMotion = {
  eraser: scribble(),
  ground: draw({ delay: 120 }),
}

function EraserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EraserIcon }
