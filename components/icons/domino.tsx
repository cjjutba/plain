import { Icon, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tile", as: "body", d: "M5.75 1.5h4.5c1.24 0 2 .76 2 2v9c0 1.24-.76 2-2 2h-4.5c-1.24 0-2-.76-2-2v-9c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "line", as: "line", d: "M4 8h8", cut: true },
  { part: "dots", as: "line", d: "M6.4 3.9h.1M9.6 5.6h.1M6.4 10.4h.1M9.6 12.1h.1M8 11.25h.1", cut: true, stone: true },
]

/* It tips over. */
const motion: IconMotion = {
  tile: tip(10, "12px 14.5px"),
  line: tip(10, "12px 14.5px"),
  dots: tip(10, "12px 14.5px"),
}

function DominoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DominoIcon }
