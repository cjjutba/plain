import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "small", as: "line", d: "M1.5 13l2.15-6h.45l2.15 6M2.25 11h3.25" },
  { part: "big", as: "line", d: "M7.75 13l3.05-10h.65l3.05 10M8.9 9.5h4.45", stone: true },
]

/* The big letter grows, the small one shrinks. */
const motion: IconMotion = {
  small: pop(0.85, "4.5px 13px"),
  big: pop(1.08, "11px 13px"),
}

function TextSizeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextSizeIcon }
