import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shop", as: "body", d: "M2.9 8.6v1.2c0 2.95 1.55 4.45 4.5 4.45h1.2c2.95 0 4.5-1.5 4.5-4.45V8.6" },
  { part: "door", as: "line", d: "M6.6 13.9v-1.3c0-.9.5-1.45 1.4-1.45s1.4.55 1.4 1.45v1.3", cut: true, stone: true },
  { part: "awning", as: "body", d: "M4.4 1.9h7.2c.85 0 1.4.35 1.75 1.1l.75 1.75c.7 1.7-.3 3.35-1.95 3.35-.85 0-1.55-.35-2.05-1-.5.65-1.2 1-2.1 1s-1.6-.35-2.1-1c-.5.65-1.2 1-2.05 1C2.2 8.1 1.2 6.45 1.9 4.75L2.65 3c.35-.75.9-1.1 1.75-1.1Z", over: true },
]

/* The awning is rolled up, drops open and bounces once. */
const motion: IconMotion = {
  awning: stretchY(0.7, "8px 1.9px"),
  shop: settle(0.4, { delay: 200 }),
  door: settle(0.4, { delay: 200 }),
}

function StoreIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StoreIcon }
