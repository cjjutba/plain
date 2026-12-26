import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M4 3.5h4c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-4c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "lens", as: "body", d: "M10.5 7.1L13 5.35c.7-.5 1.5-.1 1.5.75v3.8c0 .85-.8 1.25-1.5.75L10.5 8.9Z", joined: true },
  { part: "slash", as: "line", d: "M1.75 1.75l12.5 12.5", over: true, stone: true },
]

/* The line is drawn across the camera. */
const motion: IconMotion = {
  body: pop(0.95),
  lens: pop(0.95),
  slash: draw(),
}

function VideoOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VideoOffIcon }
