import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M2 2.5h12" },
  { part: "two", as: "line", d: "M3.75 5.5H13", stone: true },
  { part: "three", as: "line", d: "M6 8.5h5.5" },
  { part: "four", as: "line", d: "M7.25 11.5h3" },
  { part: "five", as: "line", d: "M8 14.25h1" },
]

/* It whirls from side to side. */
const motion: IconMotion = {
  one: shift(0.7, 0),
  two: shift(-0.9, 0, { delay: 40 }),
  three: shift(1, 0, { delay: 80 }),
  four: shift(-1, 0, { delay: 120 }),
  five: shift(1, 0, { delay: 160 }),
}

function TornadoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TornadoIcon }
