import { Icon, blink, jiggle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M6 5.25a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z", low: true },
  { part: "ears", as: "body", d: "M14.8 5.25a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z", low: true },
  { part: "head", as: "body", d: "M13.25 8.75a5.25 5.25 0 1 1 -10.5 0a5.25 5.25 0 1 1 10.5 0Z", over: true, low: true },
  { part: "eyes", as: "line", d: "M5.5 8.25h.1M10.4 8.25h.1", cut: true },
  { part: "nose", as: "body", d: "M8 8h0c.68 0 1.1 .42 1.1 1.1v1.3c0 .68-.42 1.1-1.1 1.1h0c-.68 0-1.1-.42-1.1-1.1v-1.3c0-.68 .42-1.1 1.1-1.1Z", cut: true, stone: true },
]

/* It wiggles its ears. */
const motion: IconMotion = {
  ears: jiggle(6, "8px 9px"),
  head: swing(4),
  eyes: [swing(4), blink("8px 8.25px")],
  nose: swing(4),
}

function KoalaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KoalaIcon }
