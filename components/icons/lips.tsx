import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lips", as: "body", d: "M1.5 8C3.4 5.9 5 4.25 6.3 4.25c.75 0 1.15.6 1.7.6s.95-.6 1.7-.6C11 4.25 12.6 5.9 14.5 8c-1.75 2.7-3.8 4-6.5 4S3.25 10.7 1.5 8Z", low: true },
  { part: "mouth", as: "line", d: "M4.25 7.9c1.4-.4 2.4-.3 3.75.1 1.35-.4 2.35-.5 3.75-.1", cut: true, stone: true },
]

/* A quick kiss. */
const motion: IconMotion = {
  lips: pop(0.88),
  mouth: pop(0.88),
}

function LipsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LipsIcon }
