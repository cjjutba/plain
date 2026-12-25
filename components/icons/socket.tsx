import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plate", as: "body", d: "M4.5 1.5h7c1.86 0 3 1.14 3 3v7c0 1.86-1.14 3-3 3h-7c-1.86 0-3-1.14-3-3v-7c0-1.86 1.14-3 3-3Z", low: true },
  { part: "hole", as: "body", d: "M12 8a4 4 0 1 1 -8 0a4 4 0 1 1 8 0Z", cut: true, lined: true },
  { part: "pins", as: "line", d: "M6.5 7.5v1M9.5 7.5v1", cut: true, stone: true },
]

/* It is ready for the plug. */
const motion: IconMotion = {
  plate: settle(0.3),
  hole: settle(0.3),
  pins: stretchY(1.5),
}

function SocketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SocketIcon }
