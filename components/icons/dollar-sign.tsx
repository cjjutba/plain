import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M11.5 4.75C11 3.5 9.75 2.9 8 2.9c-2.1 0-3.5.95-3.5 2.5 0 3.7 7.25 1.7 7.25 5.2 0 1.55-1.45 2.5-3.75 2.5-1.95 0-3.2-.65-3.75-2", joined: true, stone: true },
  { part: "bar", as: "line", d: "M8 1.25V2.9M8 13.1v1.65" },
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
