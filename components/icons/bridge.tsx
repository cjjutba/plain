import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "deck", as: "line", d: "M1.5 11h13", joined: true },
  { part: "towers", as: "line", d: "M4.5 2.75v10.75M11.5 2.75v10.75", joined: true },
  { part: "cables", as: "line", d: "M1.5 7.25c1.65-.65 2.7-2.3 3-4.5.6 5.6 6.4 5.6 7 0 .3 2.2 1.35 3.85 3 4.5", joined: true, stone: true },
  { part: "hangers", as: "line", d: "M6.75 6.9v4M9.25 6.9v4" },
]

/* The cables give as something crosses. */
const giving = settle(0.4)
const motion: IconMotion = {
  deck: giving,
  towers: giving,
  cables: giving,
  hangers: giving,
}

function BridgeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BridgeIcon }
