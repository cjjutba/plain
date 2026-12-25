import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M6.25 7L4 4.75M9.75 7L12 4.75M6.25 9L4 11.25M9.75 9L12 11.25" },
  { part: "ideas", as: "body", d: "M4.5 3.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true },
  { part: "ideas", as: "body", d: "M14.5 3.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true },
  { part: "ideas", as: "body", d: "M4.5 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true },
  { part: "ideas", as: "body", d: "M14.5 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true },
  { part: "mark", as: "body", d: "M10.5 8a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", over: true, stone: true },
]

/* The ideas branch out. */
const motion: IconMotion = {
  links: settle(0.3),
  ideas: pop(1.06),
  mark: pop(0.85),
}

function MindMapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MindMapIcon }
