import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M12.5 4a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true },
  { part: "cuff", as: "body", d: "M2.4 8.5h.7c.56 0 .9 .34 .9 .9v4.2c0 .56-.34 .9-.9 .9h-.7c-.56 0-.9-.34-.9-.9v-4.2c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "hand", as: "line", d: "M4 9.75h2.1c.5 0 .95.15 1.35.45l.85.6h1.45c.7 0 1.15.4 1.15 1s-.45 1-1.15 1H7.5M10.75 11.5l2-1.25c.6-.35 1.2-.25 1.55.25.35.5.2 1.1-.35 1.5l-2.6 1.75c-.5.35-1 .5-1.6.5H4" },
]

/* The coin drops into the hand, and the hand gives. */
const motion: IconMotion = {
  coin: nudge(0, 1.2),
  cuff: settle(0.5, { delay: 230 }),
  hand: settle(0.5, { delay: 230 }),
}

function HandCoinsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HandCoinsIcon }
