import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M3.25 4.5L8 3M3.25 4.5L8 8M3.25 11.5L8 8M3.25 11.5L8 13M8 3l4.75 5M8 8h4.75M8 13l4.75-5" },
  { part: "nodes", as: "body", d: "M4.65 4.5a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true, low: true },
  { part: "nodes", as: "body", d: "M4.65 11.5a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true, low: true },
  { part: "middle", as: "body", d: "M9.4 3a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true, stone: true },
  { part: "middle", as: "body", d: "M9.4 8a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true, stone: true },
  { part: "middle", as: "body", d: "M9.4 13a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true, stone: true },
  { part: "nodes", as: "body", d: "M14.15 8a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true, low: true },
]

/* A signal runs through it. */
const motion: IconMotion = {
  links: settle(0.1),
  nodes: pop(1.05),
  middle: pop(1.05),
}

function NeuralNetworkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NeuralNetworkIcon }
