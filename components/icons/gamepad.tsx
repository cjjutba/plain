import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pad", as: "body", d: "M5 4.5h6c1.65 0 2.65.85 2.95 2.5l.5 2.9c.3 1.65-.45 2.6-1.75 2.6-.8 0-1.35-.35-1.85-1.05l-.35-.5c-.2-.3-.45-.45-.85-.45h-3.3c-.4 0-.65.15-.85.45l-.35.5c-.5.7-1.05 1.05-1.85 1.05-1.3 0-2.05-.95-1.75-2.6l.5-2.9C2.35 5.35 3.35 4.5 5 4.5Z", low: true },
  { part: "cross", as: "line", d: "M5.5 6.5v2M4.5 7.5h2", cut: true },
  { part: "buttons", as: "dot", d: "M10.45 8a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true, stone: true },
  { part: "buttons", as: "dot", d: "M12.1 6.75a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true, stone: true },
]

/* It rumbles in the hands. */
const motion: IconMotion = {
  pad: jiggle(6),
  cross: jiggle(6),
  buttons: jiggle(6),
}

function GamepadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GamepadIcon }
