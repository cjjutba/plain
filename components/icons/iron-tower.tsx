import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tip", as: "line", d: "M8 1.25V3" },
  { part: "legs", as: "line", d: "M7.3 3C7.1 7.75 5.5 11.5 3 14.5M8.7 3c.2 4.75 1.8 8.5 4.3 11.5M5.75 14.5a2.3 2.3 0 0 1 4.5 0", joined: true },
  { part: "deck", as: "line", d: "M6.9 6.5h2.2M5.68 10.25h4.64", joined: true, stone: true },
]

/* It stands tall. */
const motion: IconMotion = {
  tip: stretchY(1.4, "8px 3px"),
  legs: settle(0.2),
  deck: settle(0.2),
}

function IronTowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IronTowerIcon }
