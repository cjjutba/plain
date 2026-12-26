import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "neck", as: "body", d: "M5.5 1.75c1 .6 1.5.6 2.5 0 1 .6 1.5.6 2.5 0L9.75 4.5h-3.5Z", joined: true, stone: true },
  { part: "bag", as: "body", d: "M8 4.5L9.75 4.5C12.1 6.2 13.75 8.6 13.75 11C13.75 13.4 12.4 14.5 10 14.5L8 14.5L6 14.5C3.6 14.5 2.25 13.4 2.25 11C2.25 8.6 3.9 6.2 6.25 4.5L8 4.5Z", low: true },
  { part: "sign", as: "line", d: "M9.5 8.35c-.3-.5-.8-.7-1.5-.7-.9 0-1.5.4-1.5 1.1 0 1.6 3 .7 3 2.3 0 .7-.6 1.1-1.5 1.1-.7 0-1.2-.2-1.5-.7M8 7v.65M8 12.15v.65", cut: true },
]

/* The bag settles down. */
const settling = settle(0.6)
const motion: IconMotion = {
  neck: [settling, jiggle(6, "8px 4.5px")],
  bag: settling,
  sign: settling,
}

function MoneyBagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoneyBagIcon }
