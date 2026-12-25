import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ticket", as: "body", d: "M4 3.5h8c1.65 0 2.5.85 2.5 2.5v.35a1.75 1.75 0 0 0 0 3.3V10c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5v-.35a1.75 1.75 0 0 0 0-3.3V6C1.5 4.35 2.35 3.5 4 3.5Z", low: true },
  { part: "mark", as: "line", d: "M5.8 8.51l1.49 1.49 2.92 -3.3", cut: true, stone: true },
]

/* It is solved. */
const motion: IconMotion = {
  ticket: settle(0.4),
  mark: draw(),
}

function TicketCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TicketCheckIcon }
