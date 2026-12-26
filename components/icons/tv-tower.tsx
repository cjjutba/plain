import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mast", as: "line", d: "M8 1v2.75M7.1 7.6L5.25 14.5M8.9 7.6l1.85 6.9M6.35 11h3.3M3.5 14.5h9" },
  { part: "ball", as: "body", d: "M10 5.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true, stone: true },
]

/* It sends the news. */
const motion: IconMotion = {
  mast: settle(0.1),
  ball: pop(1.09, "8px 5.75px"),
}

function TvTowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TvTowerIcon }
