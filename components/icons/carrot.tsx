import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "carrot", as: "body", d: "M10.59 5.21C11.99 6.6 12.15 8.17 11.02 9.3C9.16 11.16 5.18 12.75 3.58 13.02C3.25 13.08 3.05 13.02 2.92 12.88C2.78 12.75 2.72 12.55 2.78 12.22C3.05 10.62 4.64 6.64 6.5 4.78C7.63 3.65 9.2 3.81 10.59 5.21Z", low: true },
  { part: "leaves", as: "line", d: "M10.76 5.04l2.33-2.33M10.09 4.38C9.63 3.11 9.83 2.12 10.69 1.25M11.42 5.71c1.26 .47 2.26 .27 3.12-.6", stone: true },
  { part: "nicks", as: "line", d: "M9.93 9.86l-1.33-1.33M4.78 7.7l1.33 1.33", cut: true },
]

/* It is pulled out of the ground. */
const motion: IconMotion = {
  carrot: nudge(1.1, -1.1),
  leaves: nudge(1.1, -1.1, { delay: 30 }),
  nicks: nudge(1.1, -1.1),
}

function CarrotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CarrotIcon }
