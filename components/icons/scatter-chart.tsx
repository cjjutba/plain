import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 1.5v9.75c0 2.1 1.15 3.25 3.25 3.25h9.75" },
  { part: "one", as: "dot", d: "M6.15 10.25a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z" },
  { part: "two", as: "dot", d: "M8.9 6.75a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z" },
  { part: "one", as: "dot", d: "M11.15 9.5a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z" },
  { part: "three", as: "dot", d: "M13.9 4a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", stone: true },
]

/* The points jump up one after the other. */
const motion: IconMotion = {
  axis: settle(0.25, { delay: 260 }),
  one: hop(0.9, "8px 11px"),
  two: hop(0.9, "8px 7.65px", { delay: 60 }),
  three: hop(0.9, "13px 5px", { delay: 120 }),
}

function ScatterChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScatterChartIcon }
