import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shop", as: "body", d: "M2.5 6.5h11v5c0 2-1 3-3 3h-5c-2 0-3-1-3-3Z", low: true },
  { part: "door", as: "body", d: "M6.25 14.5v-2.25c0-1.1.65-1.75 1.75-1.75s1.75.65 1.75 1.75v2.25Z", cut: true, joined: true, stone: true },
  { part: "awning", as: "body", d: "M4.1 1.5h7.8c.8 0 1.35.35 1.7 1.05l.85 1.75c.65 1.5-.35 3.2-2.05 3.2-.95 0-1.7-.4-2.2-1.1-.5.7-1.25 1.1-2.2 1.1s-1.7-.4-2.2-1.1c-.5.7-1.25 1.1-2.2 1.1C1.9 7.5.9 5.8 1.55 4.3L2.4 2.55C2.75 1.85 3.3 1.5 4.1 1.5Z", over: true },
]

/* The awning is rolled up, drops open and bounces once. */
const motion: IconMotion = {
  awning: stretchY(0.7, "8px 1.9px"),
  shop: settle(0.4, { delay: 260 }),
  door: settle(0.4, { delay: 260 }),
}

function StoreIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StoreIcon }
