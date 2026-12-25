import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "paper", as: "body", d: "M5 1.5h6c1.65 0 2.5.85 2.5 2.5v10.5l-1.85-1.25L9.8 14.5 8 13.25 6.2 14.5l-1.85-1.25L2.5 14.5V4c0-1.65.85-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M9.64 5.89c-.23-.62-.82-.98-1.6-.98c-.94 0-1.6 .43-1.6 1.13c0 1.6 3.2 .78 3.2 2.38c0 .74-.66 1.17-1.64 1.17c-.82 0-1.44-.35-1.68-1.01M8 4.05l0 .86M8 9.59l0 .86", cut: true, stone: true },
]

/* The total is on it. */
const motion: IconMotion = {
  paper: settle(0.4),
  mark: stretch(0.3, "8px 7.25px"),
}

function ReceiptDollarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReceiptDollarIcon }
