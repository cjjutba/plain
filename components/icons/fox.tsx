import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8 4.9C9.2 4.4 10 3.8 11 2.6L12.8 1.6C13.5 1.2 14 1.5 14 2.25L14 7.5C14 9 13 10.5 11.75 11.6L9.1 14C8.7 14.35 8.35 14.5 8 14.5C7.65 14.5 7.3 14.35 6.9 14L4.25 11.6C3 10.5 2 9 2 7.5L2 2.25C2 1.5 2.5 1.2 3.2 1.6L5 2.6C6 3.8 6.8 4.4 8 4.9Z", low: true, joined: true },
  { part: "cheeks", as: "line", d: "M2.25 8.1c2.6.2 4.3 2 4.75 5.4M13.75 8.1c-2.6.2-4.3 2-4.75 5.4", cut: true },
  { part: "eyes", as: "line", d: "M5.6 7.4h.1M10.3 7.4h.1", cut: true, stone: true },
]

/* It tilts its head. */
const motion: IconMotion = {
  head: swing(7, "8px 13px"),
  cheeks: swing(7, "8px 13px"),
  eyes: swing(7, "8px 13px"),
}

function FoxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FoxIcon }
