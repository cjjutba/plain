import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M4.5 8a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true },
  { part: "arrows", as: "line", d: "M6 5.75L7.4 8 6 10.25M10 5.75L11.4 8 10 10.25" },
  { part: "mark", as: "dot", d: "M14.65 8a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", stone: true },
]

/* It goes one deeper. */
const motion: IconMotion = {
  one: settle(0.3),
  arrows: nudge(0.7, 0),
  mark: pop(1.3, "13.75px 8px"),
}

function BreadcrumbIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BreadcrumbIcon }
