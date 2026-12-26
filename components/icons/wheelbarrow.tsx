import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "body", d: "M4.1 5h10.4l-1.9 4.4c-.25.6-.65.85-1.3.85H7.5c-.65 0-1-.25-1.25-.85Z", low: true, joined: true },
  { part: "handles", as: "line", d: "M1.5 3.75h2l3.25 7.5h5.75", joined: true },
  { part: "wheel", as: "body", d: "M13.25 12.6a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", over: true, stone: true },
  { part: "leg", as: "line", d: "M6.75 11.25L5.5 14.25" },
]

/* It is tipped. */
const motion: IconMotion = {
  handles: swing(-6, "11.5px 12.6px"),
  tray: swing(-6, "11.5px 12.6px"),
  wheel: swing(-6, "11.5px 12.6px"),
  leg: swing(-6, "11.5px 12.6px"),
}

function WheelbarrowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WheelbarrowIcon }
