import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tower", as: "body", d: "M6.79 2.24l4.15 .66c.55 .09 .84 .48 .75 1.03l-1.52 9.58c-.09 .55-.48 .84-1.03 .75l-4.15-.66c-.55-.09-.84-.48-.75-1.03l1.52-9.58c.09-.55 .48-.84 1.03-.75Z", low: true, joined: true },
  { part: "floors", as: "line", d: "M5.67 5.1l5.43 .86M5.24 7.82l5.43 .86M4.81 10.53l5.43 .86", cut: true, stone: true },
  { part: "top", as: "line", d: "M8.86 2.57l.23-1.48" },
  { part: "ground", as: "line", d: "M2.5 14.75h11" },
]

/* It leans a bit more. */
const motion: IconMotion = {
  tower: swing(5, "8px 14.5px"),
  floors: swing(5, "8px 14.5px"),
  top: swing(5, "8px 14.5px"),
  ground: settle(0.1),
}

function LeaningTowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LeaningTowerIcon }
