import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 1.75C8.7 1.75 9.2 2 9.75 2.45L13.1 5.3C13.75 5.85 14 6.4 14 7.2L14 11.5C14 13.35 13.1 14.25 11.25 14.25L8 14.25L4.75 14.25C2.9 14.25 2 13.35 2 11.5L2 7.2C2 6.4 2.25 5.85 2.9 5.3L6.25 2.45C6.8 2 7.3 1.75 8 1.75Z", low: true },
  { part: "waves", as: "line", d: "M4.75 7.9c1.9-1.6 4.6-1.6 6.5 0M6.4 9.8c.95-.75 2.25-.75 3.2 0", cut: true },
  { part: "dot", as: "line", d: "M8 11.6h.1", cut: true, stone: true },
]

/* The signal spreads. */
const motion: IconMotion = {
  house: settle(0.4),
  waves: pop(1.12, "8px 11.6px"),
  dot: pop(1.4, "8px 11.6px"),
}

function HouseWifiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HouseWifiIcon }
