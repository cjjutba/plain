import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M4.73 4.03L6.52 3.47M4.5 5.42L6.75 7.08M4.5 10.58L6.75 8.92M4.73 11.97L6.52 12.53M9.07 4.12L11.68 6.88M9.55 8L11.2 8M9.07 11.88L11.68 9.12" },
  { part: "nodes", as: "body", d: "M4.65 4.5a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", low: true, joined: true },
  { part: "nodes", as: "body", d: "M4.65 11.5a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", low: true, joined: true },
  { part: "middle", as: "body", d: "M9.4 3a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true, joined: true },
  { part: "middle", as: "body", d: "M9.4 8a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true, joined: true },
  { part: "middle", as: "body", d: "M9.4 13a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true, joined: true },
  { part: "nodes", as: "body", d: "M14.15 8a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", low: true, joined: true },
]

/* The layer in the middle thinks. */
const motion: IconMotion = {
  links: settle(0.2),
  nodes: settle(0.2),
  middle: pop(1.06),
}

function NeuralNetworkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NeuralNetworkIcon }
