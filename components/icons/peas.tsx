import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pod", as: "body", d: "M2.06 11.71C2.53 8.12 3.94 6.41 6.15 5.03S10.5 3.13 13.94 4.29C13.47 7.88 12.06 9.59 9.85 10.97S5.5 12.87 2.06 11.71Z", low: true },
  { part: "peas", as: "dot", d: "M6.52 9.64a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", cut: true, stone: true },
  { part: "peas", as: "dot", d: "M9.15 8a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", cut: true, stone: true },
  { part: "peas", as: "dot", d: "M11.78 6.36a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", cut: true, stone: true },
]

/* The peas pop. */
const motion: IconMotion = {
  pod: settle(0.4),
  peas: pop(1.15),
}

function PeasIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PeasIcon }
