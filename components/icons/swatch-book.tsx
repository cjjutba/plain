import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M14.5 10.75l0 2.5c0 .73-.53 1.25-1.25 1.25l-9.25 0c-1.45 0-2.5-1.05-2.5-2.5l0 0c0-1.45 1.05-2.5 2.5-2.5l9.25 0c.72 0 1.25 .53 1.25 1.25Z", low: true },
  { part: "back", as: "body", d: "M10.54 3.69l1.77 1.77c.52 .52 .51 1.26 0 1.77l-6.54 6.54c-1.03 1.03-2.51 1.03-3.54 0l0 0c-1.03-1.03-1.03-2.51 0-3.54l6.54-6.54c.51-.51 1.26-.51 1.77 0Z", over: true, low: true },
  { part: "front", as: "body", d: "M2.75 1.5l2.5 0c.73 0 1.25 .53 1.25 1.25l0 9.25c0 1.45-1.05 2.5-2.5 2.5l0 0c-1.45 0-2.5-1.05-2.5-2.5l0-9.25c0-.72 .53-1.25 1.25-1.25Z", over: true },
  { part: "hole", as: "dot", d: "M4.75 12a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
]

/* The swatches fan out, one after the other, and fold back. */
const motion: IconMotion = {
  back: swing(9, "4px 12px"),
  front: swing(-5, "4px 12px"),
  hole: swing(-5, "4px 12px"),
}

function SwatchBookIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SwatchBookIcon }
