import { Icon, blink, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M4.75 8a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true, joined: true },
  { part: "ears", as: "body", d: "M14.75 8a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true, joined: true },
  { part: "head", as: "body", d: "M13.25 8a5.25 5.25 0 1 1 -10.5 0a5.25 5.25 0 1 1 10.5 0Z", over: true, low: true },
  { part: "face", as: "line", d: "M5.1 11.6c-.7-1-.6-2 .1-2.6-.9-1.9.9-3.7 2.8-2.4 1.9-1.3 3.7.5 2.8 2.4.7.6.8 1.6.1 2.6", cut: true, lined: true },
  { part: "eyes", as: "line", d: "M6.6 8.1h.1M9.3 8.1h.1", cut: true },
  { part: "mouth", as: "line", d: "M6.9 10.6c.75.45 1.45.45 2.2 0", cut: true, stone: true },
]

/* It makes a face. */
const motion: IconMotion = {
  ears: stretch(1.08),
  head: swing(5),
  face: swing(5),
  eyes: [swing(5), blink("8px 8.1px")],
  mouth: stretch(1.25, "8px 10.6px"),
}

function MonkeyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonkeyIcon }
