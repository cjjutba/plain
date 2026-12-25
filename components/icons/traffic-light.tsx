import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M7.5 1.5h1c2.02 0 3.25 1.24 3.25 3.25v6.5c0 2.02-1.24 3.25-3.25 3.25h-1c-2.01 0-3.25-1.24-3.25-3.25v-6.5c0-2.01 1.24-3.25 3.25-3.25Z", low: true },
  { part: "stop", as: "dot", d: "M9 4.75a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
  { part: "wait", as: "dot", d: "M9 8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true },
  { part: "go", as: "dot", d: "M9 11.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true },
]

/* The lights change. */
const motion: IconMotion = {
  case: settle(0.3),
  stop: pop(0.5, "8px 4.75px"),
  wait: pop(0.5, "8px 8px", { delay: 130 }),
  go: pop(0.5, "8px 11.25px", { delay: 260 }),
}

function TrafficLightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrafficLightIcon }
