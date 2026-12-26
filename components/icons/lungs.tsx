import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pipe", as: "line", d: "M8 1.5v4.25L6 7.25M8 5.75l2 1.5", stone: true },
  { part: "lungs", as: "body", d: "M6 5.25c0-1-.45-1.5-1.2-1.5-1.95 0-3.3 4-3.3 7.35 0 1.6.75 2.4 2 2.4 1.6 0 2.5-.9 2.5-2.5Z", low: true, joined: true },
  { part: "lungs", as: "body", d: "M10 5.25c0-1 .45-1.5 1.2-1.5 1.95 0 3.3 4 3.3 7.35 0 1.6-.75 2.4-2 2.4-1.6 0-2.5-.9-2.5-2.5Z", low: true, joined: true },
]

/* They breathe in and out. */
const motion: IconMotion = {
  pipe: settle(0.3),
  lungs: pop(1.09, "8px 7px"),
}

function LungsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LungsIcon }
