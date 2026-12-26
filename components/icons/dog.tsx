import { Icon, blink, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M4.25 3.5C5.2 2.75 6.5 2.35 8 2.35s2.8.4 3.75 1.15V9.5c0 3-1.5 4.75-3.75 4.75S4.25 12.5 4.25 9.5Z", low: true },
  { part: "eyes", as: "line", d: "M6.5 7v.5M9.5 7v.5", cut: true },
  { part: "nose", as: "line", d: "M7.4 10h1.2M8 10.1v1.4", cut: true },
  { part: "ears", as: "body", d: "M4.6 3.2C3.6 2.35 1.75 2.9 1.55 4.4L1.5 8c0 1.5 1.9 1.9 2.4.5.6-1.7.35-3.5.7-5.3Z", over: true, stone: true },
  { part: "ears", as: "body", d: "M11.4 3.2c1-.85 2.85-.3 3.05 1.2L14.5 8c0 1.5-1.9 1.9-2.4.5-.6-1.7-.35-3.5-.7-5.3Z", over: true, stone: true },
]

/* It tilts its head. */
const motion: IconMotion = {
  head: swing(9, "8px 14px"),
  nose: swing(9, "8px 14px"),
  ears: swing(9, "8px 14px", { delay: 40 }),
  eyes: [swing(9, "8px 14px"), blink("8px 7.25px")],
}

function DogIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DogIcon }
