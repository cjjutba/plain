import { Icon, jiggle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M1.75 4.75C1.75 3.15 2.65 2.25 4.5 2.25h6.25c2.35 0 3.75 1.1 3.75 3s-1.4 3-3.75 3H4.5c-1.85 0-2.75-.9-2.75-2.5Z", low: true, joined: true },
  { part: "grip", as: "line", d: "M4.75 5h5", cut: true, stone: true },
  { part: "whisks", as: "line", d: "M5 8.5v1.75M5 14.5c-1.9-1-1.9-3.25 0-4.25 1.9 1 1.9 3.25 0 4.25ZM10.5 8.5v1.75M10.5 14.5c-1.9-1-1.9-3.25 0-4.25 1.9 1 1.9 3.25 0 4.25Z" },
]

/* The whisks turn. */
const motion: IconMotion = {
  body: jiggle(2, "8px 5px"),
  grip: jiggle(2, "8px 5px"),
  whisks: stretchY(0.9, "8px 8px"),
}

function MixerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MixerIcon }
