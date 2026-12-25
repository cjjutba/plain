import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4 2.5h8c1.55 0 2.5 .95 2.5 2.5v6c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-6c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M5 5v6", cut: true, stone: true },
  { part: "dots", as: "line", d: "M7.9 5.5v.1M7.9 8v.1M7.9 10.5v.1M10.9 6.75v.1M10.9 9.25v.1", cut: true },
]

/* The colour fades across. */
const motion: IconMotion = {
  box: settle(0.2),
  mark: nudge(-0.5, 0),
  dots: nudge(0.7, 0),
}

function GradientIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GradientIcon }
