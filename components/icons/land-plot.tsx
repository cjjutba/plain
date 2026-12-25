import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "land", as: "line", d: "M4.5 9.5h-.4c-.75 0-1.2.3-1.5.95l-.95 2.3c-.4 1 .1 1.75 1.15 1.75h10.4c1.05 0 1.55-.75 1.15-1.75l-.95-2.3c-.3-.65-.75-.95-1.5-.95h-.4", low: true },
  { part: "pin", as: "body", d: "M8 1.5C10 1.5 11.5 2.9 11.5 4.8C11.5 7.1 9.9 9.1 8.5 11C8.3 11.3 8.15 11.4 8 11.4C7.85 11.4 7.7 11.3 7.5 11C6.1 9.1 4.5 7.1 4.5 4.8C4.5 2.9 6 1.5 8 1.5Z", stone: true },
  { part: "pin", as: "dot", d: "M9 4.8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true },
]

/* The spot is picked. */
const motion: IconMotion = {
  land: settle(0.2),
  pin: hop(1.1, "8px 11.4px"),
}

function LandPlotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LandPlotIcon }
