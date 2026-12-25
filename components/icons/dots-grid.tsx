import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dots", as: "dot", d: "M3.9 2.75a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
  { part: "dots", as: "dot", d: "M3.9 8a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
  { part: "dots", as: "dot", d: "M3.9 13.25a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
  { part: "dots", as: "dot", d: "M9.15 2.75a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
  { part: "mark", as: "dot", d: "M9.15 8a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", stone: true },
  { part: "dots", as: "dot", d: "M9.15 13.25a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
  { part: "dots", as: "dot", d: "M14.4 2.75a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
  { part: "dots", as: "dot", d: "M14.4 8a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
  { part: "dots", as: "dot", d: "M14.4 13.25a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z" },
]

/* The dots light up. */
const motion: IconMotion = {
  dots: pop(1.1),
  mark: pop(0.7),
}

function DotsGridIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DotsGridIcon }
