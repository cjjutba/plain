import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "inner", as: "line", d: "M8 4.6c-1.99 0-3.4 1.41-3.4 3.4s1.41 3.4 3.4 3.4 3.4-1.41 3.4-3.4-1.41-3.4-3.4-3.4Z", cut: true },
  { part: "dot", as: "dot", d: "M6.85 8a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", cut: true, stone: true },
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
