import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M1.5 4.6c1.1 0 1.1-1.25 2.2-1.25s1.1 1.25 2.15 1.25S6.95 3.3499999999999996 8 3.3499999999999996s1.1 1.25 2.15 1.25 1.1-1.25 2.15-1.25 1.1 1.25 2.2 1.25" },
  { part: "two", as: "line", d: "M1.5 8.6c1.1 0 1.1-1.25 2.2-1.25s1.1 1.25 2.15 1.25S6.95 7.35 8 7.35s1.1 1.25 2.15 1.25 1.1-1.25 2.15-1.25 1.1 1.25 2.2 1.25", stone: true },
  { part: "three", as: "line", d: "M1.5 12.6c1.1 0 1.1-1.25 2.2-1.25s1.1 1.25 2.15 1.25S6.95 11.35 8 11.35s1.1 1.25 2.15 1.25 1.1-1.25 2.15-1.25 1.1 1.25 2.2 1.25" },
]

/* The waves roll past each other. */
const motion: IconMotion = {
  one: shift(1, 0),
  two: shift(-1, 0, { delay: 50 }),
  three: shift(1, 0, { delay: 100 }),
}

function WavesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WavesIcon }
