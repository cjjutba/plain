import { Icon, pop, settle, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "aerial", as: "line", d: "M4 5.5l7.5-3.75", stone: true },
  { part: "case", as: "body", d: "M4 5.5h8c1.55 0 2.5 .95 2.5 2.5v3.5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-3.5c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "speaker", as: "body", d: "M7.5 9.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", cut: true },
  { part: "dial", as: "line", d: "M10 8.5h2.25M10 11h2.25", cut: true },
]

/* The dial turns and the aerial shakes. */
const motion: IconMotion = {
  aerial: swing(-8, "4px 5.5px"),
  case: settle(0.3),
  speaker: pop(1.14, "5.5px 9.75px"),
  dial: stretch(0.6, "10px 9.75px"),
}

function RadioIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RadioIcon }
