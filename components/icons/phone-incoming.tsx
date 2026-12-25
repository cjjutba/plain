import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M3.65 2.15c.75-.3 1.5 0 1.85 .75l.95 2c.3 .65 .15 1.3-.35 1.8l-.5 .5c-.35 .35-.4 .8-.15 1.25c.6 1.05 1.35 1.8 2.4 2.4c.45 .25 .9 .2 1.25-.15l.5-.5c.5-.5 1.15-.65 1.8-.35l2 .95c.75 .35 1.05 1.1 .75 1.85c-.6 1.5-1.9 2.2-3.6 1.85C5.95 13.55 2.75 10.35 1.8 5.75C1.45 4.05 2.15 2.75 3.65 2.15Z", low: true },
  { part: "arrow", as: "line", d: "M14.25 1.75L10.4 5.6", stone: true },
  { part: "arrow", as: "line", d: "M10 2.75V5c0 .65.35 1 1 1h2.25", stone: true },
]

/* The arrow comes in, and the phone shakes. */
const motion: IconMotion = {
  phone: jiggle(8),
  arrow: nudge(-1, 1),
}

function PhoneIncomingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PhoneIncomingIcon }
