import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bonds", as: "line", d: "M6 5.6L4.6 9.7M9.6 6.1l1.7 2.9" },
  { part: "one", as: "body", d: "M10 4a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true },
  { part: "two", as: "body", d: "M6 11.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true },
  { part: "three", as: "body", d: "M14.25 10.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true },
]

/* The bonds wobble. */
const motion: IconMotion = {
  bonds: settle(0.1),
  one: pop(1.08, "7.5px 4px"),
  two: nudge(-0.6, 0.4),
  three: nudge(0.6, 0.4),
}

function MoleculeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoleculeIcon }
