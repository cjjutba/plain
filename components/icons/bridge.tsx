import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "deck", as: "line", d: "M1.5 11h13" },
  { part: "towers", as: "line", d: "M4.5 2.5v11M11.5 2.5v11" },
  { part: "cables", as: "line", d: "M1.5 7.25c1.65-.65 2.6-2 3-4 .7 5 6.3 5 7 0 .4 2 1.35 3.35 3 4", stone: true },
  { part: "hangers", as: "line", d: "M6.75 6.9v4M9.25 6.9v4" },
]

/* The cables give as something crosses. */
const motion: IconMotion = {
  deck: settle(0.5),
  towers: settle(0.2),
  cables: settle(0.5),
  hangers: settle(0.5),
}

function BridgeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BridgeIcon }
