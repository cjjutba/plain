import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strip", as: "body", d: "M12.77 2.52l.71 .71c1.32 1.32 1.32 2.93 0 4.24l-6.01 6.01c-1.32 1.32-2.93 1.32-4.24 0l-.71-.71c-1.32-1.32-1.32-2.93 0-4.24l6.01-6.01c1.32-1.32 2.93-1.32 4.24 0Z", low: true },
  { part: "pad", as: "body", d: "M7.65 3.4l4.95 4.95l-4.24 4.24l-4.95-4.95l4.24-4.24Z", over: true, stone: true },
  { part: "holes", as: "line", d: "M7.75 6.48l.07 .07M9.45 8.18l.07 .07M6.44 7.79l.07 .07M8.14 9.48l.07 .07", cut: true },
]

/* It is pressed on. */
const motion: IconMotion = {
  strip: pop(0.92),
  pad: pop(0.92, "8px 8px", { delay: 40 }),
  holes: pop(0.92, "8px 8px", { delay: 40 }),
}

function BandageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BandageIcon }
