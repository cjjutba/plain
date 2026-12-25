import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M1.9 4.75h5.35M12.4 4.75h1.7" },
  { part: "one", as: "dot", d: "M7.6 4.75a2.15 2.15 0 1 0 4.3 0a2.15 2.15 0 1 0 -4.3 0Z", stone: true },
  { part: "bottom", as: "line", d: "M1.9 11.25h1.7M8.75 11.25h5.35" },
  { part: "two", as: "dot", d: "M4.1 11.25a2.15 2.15 0 1 0 4.3 0a2.15 2.15 0 1 0 -4.3 0Z", stone: true },
]

/* The two knobs slide past each other and spring back. */
const motion: IconMotion = {
  one: shift(-2, 0),
  two: shift(2, 0, { delay: 50 }),
}

function SlidersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SlidersIcon }
