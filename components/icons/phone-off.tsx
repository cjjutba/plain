import { Icon, draw, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M4.15 1.75c.75-.3 1.5 0 1.85 .75l.95 2c.3 .65 .15 1.3-.35 1.8l-.5 .5c-.35 .35-.4 .8-.15 1.25c.6 1.05 1.35 1.8 2.4 2.4c.45 .25 .9 .2 1.25-.15l.5-.5c.5-.5 1.15-.65 1.8-.35l2 .95c.75 .35 1.05 1.1 .75 1.85c-.6 1.5-1.9 2.2-3.6 1.85C6.45 13.15 3.25 9.95 2.3 5.35C1.95 3.65 2.65 2.35 4.15 1.75Z", low: true },
  { part: "slash", as: "line", d: "M14 2L2 14", over: true, stone: true },
]

/* The line is drawn across the phone. */
const motion: IconMotion = {
  phone: jiggle(8),
  slash: draw(),
}

function PhoneOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PhoneOffIcon }
