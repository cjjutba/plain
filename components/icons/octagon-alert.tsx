import { Icon, pop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "body", d: "M14.47 9.28C14.47 10.15 14.09 11.05 13.48 11.67L11.67 13.48C11.05 14.09 10.15 14.47 9.28 14.47L6.72 14.47C5.85 14.47 4.95 14.09 4.33 13.48L2.52 11.67C1.91 11.05 1.53 10.15 1.53 9.28L1.53 6.72C1.53 5.85 1.91 4.95 2.52 4.33L4.33 2.52C4.95 1.91 5.85 1.53 6.72 1.53L9.28 1.53C10.15 1.53 11.05 1.91 11.67 2.52L13.48 4.33C14.09 4.95 14.47 5.85 14.47 6.72Z", low: true },
  { part: "mark", as: "line", d: "M8 4.75V8.5", cut: true },
  { part: "dot", as: "dot", d: "M8.75 11.1a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
]

/* It asks for attention. */
const motion: IconMotion = {
  sign: settle(0.3),
  mark: swing(13, "8px 11px"),
  dot: pop(0.6, "8px 11.1px"),
}

function OctagonAlertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OctagonAlertIcon }
