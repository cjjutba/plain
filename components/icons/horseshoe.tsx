import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shoe", as: "body", d: "M3.4 1.75h1.4c.6 0 .9.3.9.9v5.6c0 1.5.8 2.5 2.3 2.5s2.3-1 2.3-2.5v-5.6c0-.6.3-.9.9-.9h1.4c.6 0 .9.3.9.9V8.5c0 3.7-2.1 6-5.5 6s-5.5-2.3-5.5-6V2.65c0-.6.3-.9.9-.9Z", low: true },
  { part: "nails", as: "line", d: "M4.1 4.5v.1M4.15 8v.1M11.9 4.5v.1M11.85 8v.1M6 12v.1M10 12v.1", cut: true, stone: true },
]

/* Good luck. */
const motion: IconMotion = {
  shoe: swing(9, "8px 14px"),
  nails: swing(9, "8px 14px"),
}

function HorseshoeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HorseshoeIcon }
