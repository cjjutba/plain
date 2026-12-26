import { Icon, blink, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M6.9 6.6C5.6 6 4.4 4.4 4.4 2.9c0-1.6 1.5-1.9 2.2-.5.5 1 .75 2.6.75 4Z", low: true, stone: true },
  { part: "ears", as: "body", d: "M9.1 6.6c1.3-.6 2.5-2.2 2.5-3.7 0-1.6-1.5-1.9-2.2-.5-.5 1-.75 2.6-.75 4Z", low: true, stone: true },
  { part: "head", as: "body", d: "M8 6.35c3.1 0 5 1.75 5 4.15s-1.95 4-5 4-5-1.6-5-4 1.9-4.15 5-4.15Z", over: true },
  { part: "eyes", as: "line", d: "M5.9 9.6v.4M10.1 9.6v.4", cut: true },
  { part: "nose", as: "line", d: "M7.25 11.6c.4.45 1.1.45 1.5 0", cut: true },
]

/* Its ears prick up. */
const motion: IconMotion = {
  ears: stretchY(1.15, "8px 7px"),
  head: settle(0.3),
  eyes: [settle(0.3), blink("8px 9.8px")],
  nose: settle(0.3),
}

function RabbitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RabbitIcon }
