import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "deck", as: "body", d: "M3.5 2.5h9c1.24 0 2 .76 2 2v7c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-7c0-1.24 .76-2 2-2Z", low: true },
  { part: "record", as: "line", d: "M9.75 8a3.25 3.25 0 1 1 -6.5 0a3.25 3.25 0 1 1 6.5 0Z", cut: true },
  { part: "centre", as: "line", d: "M6.5 8h.1", cut: true },
  { part: "arm", as: "line", d: "M12 5v3.75l-1.25 1.75", cut: true, stone: true },
]

/* The arm moves onto the record. */
const motion: IconMotion = {
  deck: settle(0.2),
  record: settle(0.4),
  centre: settle(0.4),
  arm: swing(14, "12px 5px"),
}

function TurntableIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TurntableIcon }
