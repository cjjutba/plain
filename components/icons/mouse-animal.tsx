import { Icon, blink, jiggle, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M6.75 4.75a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", low: true },
  { part: "ears", as: "body", d: "M14.75 4.75a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", low: true },
  { part: "face", as: "body", d: "M8 4.75C10.9 4.75 12.75 6.75 12.75 9.25C12.75 12 10.5 14.25 8 14.25C5.5 14.25 3.25 12 3.25 9.25C3.25 6.75 5.1 4.75 8 4.75Z", over: true, low: true },
  { part: "eyes", as: "line", d: "M6 9h.1M9.9 9h.1", cut: true },
  { part: "nose", as: "line", d: "M7.6 11.75h.8", cut: true, stone: true },
]

/* It twitches its nose. */
const motion: IconMotion = {
  ears: jiggle(6, "8px 9px"),
  face: settle(0.3),
  eyes: [settle(0.3), blink("8px 9px")],
  nose: stretch(1.6, "8px 11.75px"),
}

function MouseAnimalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MouseAnimalIcon }
