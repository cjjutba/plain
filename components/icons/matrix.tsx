import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4 1.5H2.5c-.65 0-1 .35-1 1v11c0 .65.35 1 1 1H4" },
  { part: "right", as: "line", d: "M12 1.5h1.5c.65 0 1 .35 1 1v11c0 .65-.35 1-1 1H12" },
  { part: "mark", as: "dot", d: "M6.05 4.5a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", stone: true },
  { part: "dots", as: "dot", d: "M8.8 4.5a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z" },
  { part: "dots", as: "dot", d: "M11.55 4.5a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z" },
  { part: "dots", as: "dot", d: "M6.05 8a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z" },
  { part: "mark", as: "dot", d: "M8.8 8a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", stone: true },
  { part: "dots", as: "dot", d: "M11.55 8a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z" },
  { part: "dots", as: "dot", d: "M6.05 11.5a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z" },
  { part: "dots", as: "dot", d: "M8.8 11.5a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z" },
  { part: "mark", as: "dot", d: "M11.55 11.5a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", stone: true },
]

/* The numbers shift. */
const motion: IconMotion = {
  left: nudge(-0.5, 0),
  right: nudge(0.5, 0),
  dots: settle(0.3),
  mark: pop(1.4),
}

function MatrixIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MatrixIcon }
