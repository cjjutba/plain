import { Icon, blink, hop, shift, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "light", as: "line", d: "M8 5.5V3.25" },
  { part: "lamp", as: "dot", d: "M9 2.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
  { part: "face", as: "body", d: "M6.25 5.5h3.5c1.71 0 2.75 1.05 2.75 2.75v2.5c0 1.71-1.04 2.75-2.75 2.75h-3.5c-1.7 0-2.75-1.04-2.75-2.75v-2.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "ears", as: "line", d: "M1.5 8.75v1.75M14.5 8.75v1.75" },
  { part: "eyes", as: "line", d: "M6.5 8.75v1.5M9.5 8.75v1.5", cut: true },
]

/* It blinks twice and the light on top bounces. */
const motion: IconMotion = {
  eyes: blink("8px 9.8px"),
  lamp: hop(1, "8px 3.4px"),
  face: shift(0, 1.1),
  light: shift(0, 0.8),
  ears: stretch(0.92),
}

function BotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BotIcon }
