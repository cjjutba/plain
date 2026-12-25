import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M4.75 4.75l6.5 6L8 14V2l3.25 3.25L4.75 11.25" },
  { part: "dots", as: "line", d: "M1.75 8h.1M14.15 8h.1", stone: true },
]

/* The two sides light up. */
const motion: IconMotion = {
  sign: settle(0.3),
  dots: stretch(1.12),
}

function BluetoothConnectedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BluetoothConnectedIcon }
