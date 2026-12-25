import { Icon, hop, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shield", as: "body", d: "M8 1.5C8.3 1.5 8.6 1.55 8.9 1.65L12.1 2.85C13 3.2 13.5 3.85 13.5 4.8L13.5 7.5C13.5 10.8 11.8 13 8.9 14.3C8.6 14.45 8.3 14.5 8 14.5C7.7 14.5 7.4 14.45 7.1 14.3C4.2 13 2.5 10.8 2.5 7.5L2.5 4.8C2.5 3.85 3 3.2 3.9 2.85L7.1 1.65C7.4 1.55 7.7 1.5 8 1.5Z", low: true },
  { part: "head", as: "body", d: "M9.6 5.8a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", cut: true, stone: true },
  { part: "body", as: "line", d: "M5.4 10.9c.35-1.25 1.25-1.85 2.6-1.85s2.25.6 2.6 1.85", cut: true },
]

/* The person behind the shield nods. */
const motion: IconMotion = {
  shield: pop(0.95),
  head: hop(0.7, "8px 7.6px"),
  body: settle(0.4, { delay: 80 }),
}

function ShieldUserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShieldUserIcon }
