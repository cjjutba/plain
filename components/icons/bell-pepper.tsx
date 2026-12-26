import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 4.5c0-1.6-.6-2.5-1.75-3", stone: true },
  { part: "pepper", as: "body", d: "M8 5C9 4.25 10 4 11 4C13 4 14 5.6 14 7.6C14 10.6 12.6 14.5 10.4 14.5C9.4 14.5 8.9 14 8 14C7.1 14 6.6 14.5 5.6 14.5C3.4 14.5 2 10.6 2 7.6C2 5.6 3 4 5 4C6 4 7 4.25 8 5Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M6.1 6.75c-.6 2-.5 3.75.2 5.25M9.9 6.75c.6 2 .5 3.75-.2 5.25", cut: true },
]

/* It hops. */
const motion: IconMotion = {
  stem: hop(0.9, "8px 14.5px"),
  pepper: hop(0.9, "8px 14.5px"),
  lines: hop(0.9, "8px 14.5px"),
}

function BellPepperIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellPepperIcon }
