import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "intake", as: "line", d: "M5.5 2.75h4.5M7.75 2.75v2" },
  { part: "engine", as: "body", d: "M5 4.75h5.25c.6 0 .95.2 1.25.65l.85 1.35H13V6.4c0-.5.25-.75.75-.75s.75.25.75.75v4.7c0 .5-.25.75-.75.75s-.75-.25-.75-.75v-.35h-.9l-1 1.5c-.3.5-.65.75-1.25.75H6.4c-.5 0-.85-.15-1.2-.5L3.6 10.75V7Z", low: true, joined: true },
  { part: "bolt", as: "line", d: "M8.4 6.75l-1.25 2h2l-1.25 2", cut: true, stone: true },
  { part: "side", as: "line", d: "M1.5 6.5v4.75M1.5 8.9h2" },
]

/* It turns over. */
const motion: IconMotion = {
  intake: jiggle(3),
  engine: jiggle(3),
  bolt: jiggle(3),
  side: jiggle(3),
}

function EngineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EngineIcon }
