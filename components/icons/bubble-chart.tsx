import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 1.5v9.75c0 2.1 1.15 3.25 3.25 3.25h9.75" },
  { part: "big", as: "body", d: "M9.25 8.5a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", low: true },
  { part: "small", as: "body", d: "M13.75 4.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
  { part: "dot", as: "body", d: "M13 10.75a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", low: true },
]

/* The bubbles rise. */
const motion: IconMotion = {
  axis: settle(0.25, { delay: 200 }),
  big: pop(0.8, "6.75px 8.5px"),
  small: pop(0.7, "11.75px 4.5px"),
  dot: pop(0.6, "12px 10.75px"),
}

function BubbleChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BubbleChartIcon }
