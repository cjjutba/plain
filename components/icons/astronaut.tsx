import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "helmet", as: "body", d: "M13.25 6.75a5.25 5.25 0 1 1 -10.5 0a5.25 5.25 0 1 1 10.5 0Z", low: true, joined: true },
  { part: "visor", as: "body", d: "M7 4.4h2c1.3 0 2.1 .8 2.1 2.1v.4c0 1.3-.8 2.1-2.1 2.1h-2c-1.3 0-2.1-.8-2.1-2.1v-.4c0-1.3 .8-2.1 2.1-2.1Z", cut: true, stone: true },
  { part: "suit", as: "line", d: "M3 14.5c.35-1.4 1-2.35 2-3M13 14.5c-.35-1.4-1-2.35-2-3" },
]

/* A nod from space. */
const motion: IconMotion = {
  helmet: swing(7, "8px 12px"),
  visor: swing(7, "8px 12px"),
  suit: settle(0.1),
}

function AstronautIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AstronautIcon }
