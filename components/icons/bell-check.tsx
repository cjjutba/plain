import { Icon, draw, drift, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M8 1.5C10.7 1.5 12.5 3.4 12.5 6.1L12.5 6.9C12.5 8.5 12.9 9.6 13.7 10.6C14.2 11.2 13.9 12 13.1 12L8 12L2.9 12C2.1 12 1.8 11.2 2.3 10.6C3.1 9.6 3.5 8.5 3.5 6.9L3.5 6.1C3.5 3.4 5.3 1.5 8 1.5Z", low: true },
  { part: "clapper", as: "line", d: "M6.6 14.25c.8.35 2 .35 2.8 0" },
  { part: "mark", as: "line", d: "M5.7 7.42l1.55 1.55 3.05 -3.45", cut: true, stone: true },
]

/* It is ticked off. */
const motion: IconMotion = {
  bell: swing(6, "8px 1.5px"),
  clapper: drift(0.8),
  mark: draw(),
}

function BellCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellCheckIcon }
