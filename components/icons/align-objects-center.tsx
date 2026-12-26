import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edge", as: "line", d: "M8 1.5l0 1M8 7l0 1.5M8 13.5l0 1" },
  { part: "one", as: "body", d: "M13 4.1l0 1.3c0 .68-.42 1.1-1.1 1.1l-7.8 0c-.68 0-1.1-.42-1.1-1.1l0-1.3c0-.68 .42-1.1 1.1-1.1l7.8 0c.68 0 1.1 .42 1.1 1.1Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M11 10.6l0 1.3c0 .68-.42 1.1-1.1 1.1l-3.8 0c-.68 0-1.1-.42-1.1-1.1l0-1.3c0-.68 .42-1.1 1.1-1.1l3.8 0c.68 0 1.1 .42 1.1 1.1Z", joined: true, stone: true },
]

/* They line up in the centre. */
const motion: IconMotion = {
  edge: settle(0.1),
  one: stretch(0.85),
  mark: stretch(0.85),
}

function AlignObjectsCenterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignObjectsCenterIcon }
