import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M4.3 4.85L5.94 6.25M11.7 4.85L10.06 6.25M4.3 11.15L5.94 9.75M11.7 11.15L10.06 9.75" },
  { part: "ideas", as: "body", d: "M4.5 3.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true, joined: true },
  { part: "ideas", as: "body", d: "M14.5 3.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true, joined: true },
  { part: "ideas", as: "body", d: "M4.5 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true, joined: true },
  { part: "ideas", as: "body", d: "M14.5 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M10.5 8a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true, joined: true },
]

/* The idea swells and its thoughts answer. */
const motion: IconMotion = {
  ideas: pop(1.05, "8px 8px", { delay: 100 }),
  mark: pop(1.08),
}

function MindMapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MindMapIcon }
