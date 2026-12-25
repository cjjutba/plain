import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M3.7 6.35h1.7c.43 0 .7 .27 .7 .7v1.5c0 .43-.27 .7-.7 .7h-1.7c-.43 0-.7-.27-.7-.7v-1.5c0-.43 .27-.7 .7-.7Z", low: true },
  { part: "box", as: "body", d: "M8.1 6.35h1.7c.43 0 .7 .27 .7 .7v1.5c0 .43-.27 .7-.7 .7h-1.7c-.43 0-.7-.27-.7-.7v-1.5c0-.43 .27-.7 .7-.7Z", low: true },
  { part: "top", as: "body", d: "M8.1 2.1h1.7c.43 0 .7 .27 .7 .7v1.5c0 .43-.27 .7-.7 .7h-1.7c-.43 0-.7-.27-.7-.7v-1.5c0-.43 .27-.7 .7-.7Z", stone: true },
  { part: "hull", as: "body", d: "M2.2 10.6h11.6c.65 0 .95.45.7 1.05l-.8 1.75c-.35.75-.85 1.1-1.65 1.1h-8.1c-.8 0-1.3-.35-1.65-1.1l-.8-1.75c-.25-.6.05-1.05.7-1.05Z" },
]

/* It sails by. */
const motion: IconMotion = {
  box: nudge(0.7, 0),
  top: nudge(0.7, 0),
  hull: nudge(0.7, 0),
}

function ContainerShipIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ContainerShipIcon }
