import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cab", as: "body", d: "M9.25 6h2c.55 0 .95.2 1.3.65l1.5 1.9c.3.4.45.75.45 1.25v2.45H1.75V10h7.5Z", low: true },
  { part: "bed", as: "body", d: "M1.75 4h6.75c.5 0 .75.25.75.75V10H3.9c-.6 0-.9-.25-1.1-.85L1.4 4.9C1.2 4.3 1.3 4 1.75 4Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M6.35 12.25a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M13.1 12.25a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true, low: true },
]

/* It tips its load. */
const motion: IconMotion = {
  bed: tip(-14, "2.5px 10px"),
  cab: settle(0.3),
  wheels: settle(0.1),
}

function DumpTruckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DumpTruckIcon }
