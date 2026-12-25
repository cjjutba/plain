import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "inner", as: "line", d: "M11.5 8a3.5 3.5 0 1 1 -7 0a3.5 3.5 0 1 1 7 0Z", cut: true },
  { part: "dot", as: "dot", d: "M9 8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
]

/* The rings close in on the middle, the inner one first, and spring back out. */
const motion: IconMotion = {
  dot: pop(0.4),
  inner: pop(0.8, "8px 8px", { delay: 50 }),
  outer: pop(0.92, "8px 8px", { delay: 100 }),
}

function TargetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TargetIcon }
