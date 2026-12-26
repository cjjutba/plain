import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M1.75 1.75h1.5c.6 0 .95.25 1.1.85l2.4 8.9M7.75 14l6.25-1.75" },
  { part: "wheel", as: "body", d: "M8.35 12.9a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", low: true, joined: true },
  { part: "box", as: "body", d: "M6.73 4.63l3.86-1.04c.75-.2 1.33 .14 1.53 .88l1.04 3.86c.2 .75-.13 1.33-.88 1.53l-3.86 1.04c-.74 .2-1.33-.13-1.53-.88l-1.04-3.86c-.2-.74 .14-1.33 .88-1.53Z", joined: true, stone: true },
]

/* It tips back. */
const motion: IconMotion = {
  frame: swing(-6, "6.75px 12.9px"),
  box: swing(-6, "6.75px 12.9px"),
  wheel: settle(0.1),
}

function HandTruckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HandTruckIcon }
