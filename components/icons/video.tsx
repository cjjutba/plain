import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M4 3.5h4c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-4c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "rec", as: "dot", d: "M5.25 6.25a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true },
  { part: "lens", as: "body", d: "M10.5 7.1L13 5.35c.7-.5 1.5-.1 1.5.75v3.8c0 .85-.8 1.25-1.5.75L10.5 8.9Z", joined: true, stone: true },
]

/* The lens slides out to focus as the body gives, and both spring back. */
const motion: IconMotion = {
  body: stretch(0.94, "10.5px 8px"),
  lens: stretch(1.22, "10.5px 8px"),
  rec: pop(0.3, "4.7px 6.5px"),
}

function VideoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VideoIcon }
