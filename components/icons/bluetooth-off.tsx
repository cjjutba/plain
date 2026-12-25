import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M4.5 4.75l7 6L8 14V2l3.5 3.25L4.5 11.25" },
  { part: "slash", as: "line", d: "M2 2.5l12 11", over: true, stone: true },
]

/* The sign is struck out. */
const motion: IconMotion = {
  sign: settle(0.3),
  slash: draw(),
}

function BluetoothOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BluetoothOffIcon }
