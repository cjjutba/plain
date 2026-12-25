import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "paper", as: "body", d: "M5 1.5h6c1.65 0 2.5.85 2.5 2.5v10.5l-1.85-1.25L9.8 14.5 8 13.25 6.2 14.5l-1.85-1.25L2.5 14.5V4c0-1.65.85-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M6.3 5.3l3.4 3.4M9.7 5.3l-3.4 3.4", cut: true, stone: true },
]

/* It is cancelled. */
const motion: IconMotion = {
  paper: settle(0.4),
  mark: pop(0.6, "8px 7px"),
}

function ReceiptXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReceiptXIcon }
