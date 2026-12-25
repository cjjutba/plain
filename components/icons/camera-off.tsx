import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "camera", as: "body", d: "M4.6 4.5c.5 0 .85-.2 1.1-.6l.5-.75C6.5 2.7 6.95 2.5 7.5 2.5h1c.55 0 1 .2 1.3.65l.5.75c.25.4.6.6 1.1.6h.35c1.85 0 2.75.9 2.75 2.75v3.5c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75v-3.5C1.5 5.4 2.4 4.5 4.25 4.5Z", low: true },
  { part: "lens", as: "body", d: "M10.4 8.75a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z", cut: true },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* The line is drawn across the camera. */
const motion: IconMotion = {
  camera: pop(0.95),
  lens: pop(0.95),
  slash: draw(),
}

function CameraOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CameraOffIcon }
