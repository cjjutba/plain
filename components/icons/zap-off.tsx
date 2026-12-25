import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bolt", as: "body", d: "M9.38 2.08C9.52 1.16 9.24 1.04 8.66 1.77L3.35 8.37C2.89 8.94 3.06 9.3 3.8 9.3L6.9 9.3C7.15 9.3 7.28 9.45 7.24 9.7L6.62 13.92C6.48 14.84 6.76 14.96 7.34 14.23L12.65 7.63C13.11 7.06 12.94 6.7 12.2 6.7L9.1 6.7C8.85 6.7 8.72 6.55 8.76 6.3Z", low: true },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* The power goes out. */
const motion: IconMotion = {
  bolt: settle(0.4),
  slash: draw(),
}

function ZapOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ZapOffIcon }
