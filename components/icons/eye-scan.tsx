import { Icon, pop, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "corners", as: "line", d: "M1.5 4.75V4c0-1.65.85-2.5 2.5-2.5h.75M11.25 1.5H12c1.65 0 2.5.85 2.5 2.5v.75M14.5 11.25V12c0 1.65-.85 2.5-2.5 2.5h-.75M4.75 14.5H4c-1.65 0-2.5-.85-2.5-2.5v-.75" },
  { part: "eye", as: "body", d: "M3.6 8C4.6 6.2 6.1 5.1 8 5.1S11.4 6.2 12.4 8C11.4 9.8 9.9 10.9 8 10.9S4.6 9.8 3.6 8Z", low: true },
  { part: "mark", as: "dot", d: "M9.2 8a1.2 1.2 0 1 1 -2.4 0a1.2 1.2 0 1 1 2.4 0Z", cut: true, stone: true },
]

/* It looks you in the eye. */
const motion: IconMotion = {
  corners: pop(0.92),
  eye: stretchY(0.8, "8px 8px"),
  mark: pop(0.8),
}

function EyeScanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EyeScanIcon }
