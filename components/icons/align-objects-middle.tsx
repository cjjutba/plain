import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edge", as: "line", d: "M1.5 8l1 0M7 8l1.5 0M13.5 8l1 0" },
  { part: "one", as: "body", d: "M4.1 3l1.3 0c.68 0 1.1 .42 1.1 1.1l0 7.8c0 .68-.42 1.1-1.1 1.1l-1.3 0c-.68 0-1.1-.42-1.1-1.1l0-7.8c0-.68 .42-1.1 1.1-1.1Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M10.6 5l1.3 0c.68 0 1.1 .42 1.1 1.1l0 3.8c0 .68-.42 1.1-1.1 1.1l-1.3 0c-.68 0-1.1-.42-1.1-1.1l0-3.8c0-.68 .42-1.1 1.1-1.1Z", joined: true, stone: true },
]

/* They line up in the middle. */
const motion: IconMotion = {
  edge: settle(0.1),
  one: stretchY(0.85),
  mark: stretchY(0.85),
}

function AlignObjectsMiddleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignObjectsMiddleIcon }
