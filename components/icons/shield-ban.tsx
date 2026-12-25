import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shield", as: "body", d: "M8 1.5C8.3 1.5 8.6 1.55 8.9 1.65L12.1 2.85C13 3.2 13.5 3.85 13.5 4.8L13.5 7.5C13.5 10.8 11.8 13 8.9 14.3C8.6 14.45 8.3 14.5 8 14.5C7.7 14.5 7.4 14.45 7.1 14.3C4.2 13 2.5 10.8 2.5 7.5L2.5 4.8C2.5 3.85 3 3.2 3.9 2.85L7.1 1.65C7.4 1.55 7.7 1.5 8 1.5Z", low: true },
  { part: "mark", as: "line", d: "M10.6 7.75a2.6 2.6 0 1 1 -5.2 0a2.6 2.6 0 1 1 5.2 0ZM6.2 5.95l3.6 3.6", cut: true, stone: true },
]

/* It is kept out. */
const motion: IconMotion = {
  shield: settle(0.4),
  mark: turn(180, "8px 7.75px"),
}

function ShieldBanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShieldBanIcon }
