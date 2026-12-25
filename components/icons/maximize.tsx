import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "line", d: "M10.5 2.5h.5c1.65 0 2.5.85 2.5 2.5v.5M5.5 13.5H5c-1.65 0-2.5-.85-2.5-2.5v-.5" },
  { part: "stone", as: "line", d: "M2.5 5.5V5c0-1.65.85-2.5 2.5-2.5h.5M13.5 10.5v.5c0 1.65-.85 2.5-2.5 2.5h-.5", stone: true },
]

/* The four corners push out. */
const motion: IconMotion = {
  rest: pop(1.14),
  stone: pop(1.14, "8px 8px", { delay: 40 }),
}

function MaximizeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MaximizeIcon }
