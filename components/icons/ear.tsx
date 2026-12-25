import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ear", as: "line", d: "M3.5 7.25V6a4.5 4.5 0 0 1 9 0c0 3-2.75 3.75-2.75 6a2.5 2.5 0 0 1-4.65 1.25" },
  { part: "inner", as: "line", d: "M6 6.5V6a2 2 0 0 1 4 0c0 1.7-2.25 2-2.25 3.75", stone: true },
]

/* It leans in to listen. */
const motion: IconMotion = {
  ear: swing(7, "8px 14px"),
  inner: swing(7, "8px 14px", { delay: 40 }),
}

function EarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EarIcon }
