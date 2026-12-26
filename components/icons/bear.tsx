import { Icon, blink, jiggle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M5.85 4a2.1 2.1 0 1 1 -4.2 0a2.1 2.1 0 1 1 4.2 0Z", low: true },
  { part: "ears", as: "body", d: "M14.35 4a2.1 2.1 0 1 1 -4.2 0a2.1 2.1 0 1 1 4.2 0Z", low: true },
  { part: "head", as: "body", d: "M13.6 8.75a5.6 5.6 0 1 1 -11.2 0a5.6 5.6 0 1 1 11.2 0Z", over: true, low: true },
  { part: "eyes", as: "line", d: "M5.75 8h.1M10.15 8h.1", cut: true },
  { part: "snout", as: "body", d: "M7.6 9.25h.8c.84 0 1.35 .51 1.35 1.35v.05c0 .84-.51 1.35-1.35 1.35h-.8c-.84 0-1.35-.51-1.35-1.35v-.05c0-.84 .51-1.35 1.35-1.35Z", cut: true, stone: true },
]

/* It wiggles its ears. */
const motion: IconMotion = {
  ears: jiggle(6, "8px 9px"),
  head: swing(4),
  eyes: [swing(4), blink("8px 8px")],
  snout: swing(4),
}

function BearIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BearIcon }
