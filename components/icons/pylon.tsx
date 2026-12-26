import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tower", as: "line", d: "M6.75 1.5h2.5L12 14.5M6.75 1.5L4 14.5M5.4 7.75l5.9 3.6M10.6 7.75l-5.9 3.6" },
  { part: "arms", as: "line", d: "M1.75 4.5h12.5M2 4.5v1.75M14 4.5v1.75", joined: true, stone: true },
]

/* The current hums. */
const motion: IconMotion = {
  tower: settle(0.1),
  arms: jiggle(2, "8px 4.5px"),
}

function PylonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PylonIcon }
