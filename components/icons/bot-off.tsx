import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "light", as: "line", d: "M8 5.5V3.25" },
  { part: "light", as: "dot", d: "M9 2.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "face", as: "body", d: "M6.25 5.5h3.5c1.71 0 2.75 1.05 2.75 2.75v2.5c0 1.71-1.04 2.75-2.75 2.75h-3.5c-1.7 0-2.75-1.04-2.75-2.75v-2.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "ears", as: "line", d: "M1.5 8.75v1.75M14.5 8.75v1.75" },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* The robot is switched off. */
const motion: IconMotion = {
  light: settle(0.3),
  face: settle(0.3),
  ears: settle(0.3),
  slash: draw(),
}

function BotOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BotOffIcon }
