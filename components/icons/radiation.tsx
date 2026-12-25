import { Icon, pop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "blades", as: "body", d: "M7.05 6.1L5.75 3.85c1.4-.8 3.1-.8 4.5 0L8.95 6.1c-.6-.35-1.3-.35-1.9 0Z", cut: true, stone: true },
  { part: "blades", as: "body", d: "M10.12 8.13L12.72 8.13c-.01 1.61-.86 3.08-2.25 3.9L9.17 9.77c.6-.34 .95-.95 .95-1.65Z", cut: true, stone: true },
  { part: "blades", as: "body", d: "M6.83 9.77L5.53 12.02c-1.39-.81-2.24-2.28-2.25-3.9L5.88 8.13c0 .69 .35 1.3 .95 1.65Z", cut: true, stone: true },
  { part: "core", as: "dot", d: "M8.75 8a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true },
]

/* The three blades turn. */
const motion: IconMotion = {
  ring: settle(0.3),
  blades: turn(120),
  core: pop(1.2),
}

function RadiationIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RadiationIcon }
