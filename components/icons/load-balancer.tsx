import { Icon, draw, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M5.5 1.5h5c.93 0 1.5 .57 1.5 1.5v1c0 .93-.57 1.5-1.5 1.5h-5c-.93 0-1.5-.57-1.5-1.5v-1c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "lines", as: "line", d: "M8 5.5v4.75M3 10.25V9.5c0-.95.55-1.5 1.5-1.5h7c.95 0 1.5.55 1.5 1.5v.75" },
  { part: "low", as: "dot", d: "M4.5 12.5a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z" },
  { part: "low", as: "dot", d: "M9.5 12.5a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z" },
  { part: "low", as: "dot", d: "M14.5 12.5a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z" },
]

/* The traffic is shared. */
const motion: IconMotion = {
  top: settle(0.5),
  lines: draw(),
  low: pop(1.2, "8px 12.5px"),
}

function LoadBalancerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LoadBalancerIcon }
