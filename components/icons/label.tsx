import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chip", as: "body", d: "M5 4.5h6c2.17 0 3.5 1.33 3.5 3.5v0c0 2.17-1.33 3.5-3.5 3.5h-6c-2.17 0-3.5-1.33-3.5-3.5v0c0-2.17 1.33-3.5 3.5-3.5Z", low: true },
  { part: "mark", as: "dot", d: "M6 8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
  { part: "text", as: "line", d: "M7.75 8h3.75", cut: true },
]

/* It gets its label. */
const motion: IconMotion = {
  chip: settle(0.3),
  mark: pop(1.3, "5px 8px"),
  text: settle(0.2),
}

function LabelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LabelIcon }
