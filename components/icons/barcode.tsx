import { Icon, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M2 3.5v9M4.75 3.5v9" },
  { part: "two", as: "line", d: "M7.5 3.5v6.25M10 3.5v6.25", stone: true },
  { part: "three", as: "line", d: "M12.25 3.5v6.25M14 3.5v9" },
  { part: "foot", as: "line", d: "M7.5 12.5h4.25" },
]

/* The bars are read from left to right. */
const motion: IconMotion = {
  one: stretchY(0.8),
  two: stretchY(0.8, "8px 8px", { delay: 70 }),
  three: stretchY(0.8, "8px 8px", { delay: 140 }),
  foot: stretch(0.6, "9.5px 12.5px", { delay: 100 }),
}

function BarcodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BarcodeIcon }
