import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dryer", as: "body", d: "M6 2.5h4.75c2.5 0 3.75 1.4 3.75 3.25S13.25 9 10.75 9L6 8.25Z", low: true },
  { part: "nozzle", as: "body", d: "M6 3v4.75l-1.1.35c-.5.15-.9-.1-.9-.65V3.3c0-.55.4-.8.9-.65Z", joined: true, stone: true },
  { part: "knob", as: "dot", d: "M12 5.75a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true },
  { part: "handle", as: "body", d: "M9 9h3.25l-.6 4.35c-.1.8-.5 1.15-1.25 1.15h-.55c-.85 0-1.2-.45-1.1-1.25Z", low: true, joined: true },
  { part: "air", as: "line", d: "M1.5 3.75h.75M1.5 7h.75" },
]

/* It blows warm air. */
const motion: IconMotion = {
  dryer: jiggle(3, "10px 14px"),
  nozzle: jiggle(3, "10px 14px"),
  knob: jiggle(3, "10px 14px"),
  handle: jiggle(3, "10px 14px"),
  air: nudge(-0.9, 0),
}

function HairDryerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HairDryerIcon }
