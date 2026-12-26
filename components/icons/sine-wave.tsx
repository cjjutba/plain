import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 8h.1M4.75 8h.1M11.15 8h.1M14.4 8h.1M8 8h.1", low: true, joined: true },
  { part: "wave", as: "line", d: "M1.5 8c1.1-4.3 2.15-5.5 3.25-5.5C7 2.5 9 13.5 11.25 13.5c1.1 0 2.15-1.2 3.25-5.5", stone: true },
]

/* The wave moves on. */
const motion: IconMotion = {
  axis: settle(0.1),
  wave: draw(),
}

function SineWaveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SineWaveIcon }
