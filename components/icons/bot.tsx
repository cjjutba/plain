import { Icon, blink, hop, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "light", as: "line", d: "M8 5V3.2" },
  { part: "lamp", as: "dot", d: "M6.5 2.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z", stone: true },
  { part: "face", as: "body", d: "M5.75 5.1h4.5c2.25 0 3.75 1.5 3.75 3.75v.6c0 2.99-1.76 4.75-4.75 4.75h-2.5c-2.99 0-4.75-1.76-4.75-4.75v-.6c0-2.25 1.5-3.75 3.75-3.75Z" },
  { part: "eyes", as: "line", d: "M5.6 9.2v1.2M10.4 9.2v1.2", cut: true },
]

/* It blinks twice and the light on top bounces. */
const motion: IconMotion = {
  eyes: blink("8px 9.8px"),
  lamp: hop(1, "8px 3.4px"),
  face: shift(0, 1.1),
}

function BotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BotIcon }
