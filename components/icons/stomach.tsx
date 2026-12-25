import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stomach", as: "body", d: "M7 1.5v2.6c0 .85.35 1.15 1.1.9C11 4 13.5 5.6 13.5 8.75c0 3.2-2.2 5.25-5.6 5.25-1.75 0-2.4.1-3.4-.6-.6-.45-1.1-.45-1.6 0l-.4.35-1-1.6.75-.65c1.15-.9 2.35-.8 3.5 0 .5.35 1 .1.85-.5C6 8.6 4.5 7.5 4.5 4.6V1.5Z", low: true },
  { part: "fold", as: "line", d: "M10.9 8c0 1.75-.9 2.75-2.4 3", cut: true, stone: true },
]

/* It rumbles. */
const motion: IconMotion = {
  stomach: jiggle(4),
  fold: jiggle(4),
}

function StomachIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StomachIcon }
