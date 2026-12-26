import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "garage", as: "body", d: "M8 1.75C8.5 1.75 8.95 1.85 9.4 2.05L13.1 3.9C14.1 4.4 14.5 5.1 14.5 6.1L14.5 14.25L8 14.25L1.5 14.25L1.5 6.1C1.5 5.1 1.9 4.4 2.9 3.9L6.6 2.05C7.05 1.85 7.5 1.75 8 1.75Z", low: true, joined: true },
  { part: "door", as: "line", d: "M4 14V8.25h8V14", cut: true, joined: true },
  { part: "slats", as: "line", d: "M4.25 10.25h7.5M4.25 12.25h7.5", cut: true, stone: true },
]

/* The door rolls up. */
const motion: IconMotion = {
  garage: settle(0.2),
  door: settle(0.2),
  slats: nudge(0, -0.6),
}

function GarageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GarageIcon }
