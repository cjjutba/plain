import { Icon, beat, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M6 1.5h4c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-4c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "tweeter", as: "dot", d: "M8.9 4.5a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", cut: true },
  { part: "cone", as: "body", d: "M10.4 9.75a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z", cut: true, stone: true },
]

/* The cone beats with the music. */
const motion: IconMotion = {
  case: pop(1.03),
  tweeter: pop(1.4, "8px 4.5px"),
  cone: beat("8px 9.75px"),
}

function SpeakerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpeakerIcon }
