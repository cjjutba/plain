import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M4 4.75l7.5 6L8 14V2l3.5 3.25L4 11.25", stone: true },
]

/* The line is drawn in one go. */
const motion: IconMotion = {
  sign: draw({ duration: 800 }),
}

function BluetoothIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BluetoothIcon }
