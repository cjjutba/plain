import { Icon, settle, sway, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "body", d: "M8 3.75c3.25 0 5 2.1 5 6.25H3c0-4.15 1.75-6.25 5-6.25Z", low: true },
  { part: "band", as: "body", d: "M3 10h10c.78 0 1.25 .48 1.25 1.25v1c0 .78-.47 1.25-1.25 1.25h-10c-.77 0-1.25-.47-1.25-1.25v-1c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
  { part: "ribs", as: "line", d: "M5 11.25v1M8 11.25v1M11 11.25v1", cut: true },
  { part: "pompom", as: "body", d: "M9.25 2.5a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", joined: true, stone: true },
]

/* The pompom bobs. */
const sitting = settle(0.4)
const motion: IconMotion = {
  hat: sitting,
  band: sitting,
  ribs: sitting,
  pompom: [sitting, sway({ rotate: 12 }, "8px 4.5px")],
}

function BeanieIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BeanieIcon }
