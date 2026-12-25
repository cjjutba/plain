import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "posts", as: "line", d: "M6.6 2.1c-.5 3.9-1.05 7.9-1.7 11.8M11.1 2.1c-.5 3.9-1.05 7.9-1.7 11.8" },
  { part: "top", as: "line", d: "M2.75 5.75h11", stone: true },
  { part: "bottom", as: "line", d: "M2.25 10.25h11", stone: true },
]

/* The two bars are pulled apart and spring back, one just after the other. */
const motion: IconMotion = {
  top: shift(1.3, 0),
  bottom: shift(-1.3, 0, { delay: 50 }),
}

function HashIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HashIcon }
