import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M11.6 4.9C11 3.7 9.8 3.1 8 3.1c-2.2 0-3.6.9-3.6 2.4 0 3.5 7.3 1.4 7.3 5 0 1.5-1.45 2.4-3.7 2.4-1.9 0-3.15-.6-3.75-1.8" },
  { part: "bar", as: "line", d: "M8 1.4v1.7M8 12.9v1.7", stone: true },
]

/* It is tossed like a coin, turns over once and bounces as it lands. */
const motion: IconMotion = {
  sign: flip(),
  bar: flip(),
}

function DollarSignIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DollarSignIcon }
