import { Icon, draw, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M7.85 1.6h.3c1.56 0 2.6 1.04 2.6 2.6v3.1c0 1.7-1 2.7-2.7 2.7h-.1c-1.7 0-2.7-1-2.7-2.7v-3.1c0-1.56 1.04-2.6 2.6-2.6Z" },
  { part: "stand", as: "line", d: "M2.9 8.1c.3 2.75 2.1 4.3 5.1 4.3s4.8-1.55 5.1-4.3M8 12.6v1.7" },
  { part: "slash", as: "line", d: "M2.4 2.6c3.4 4 6.9 7.5 11.2 10.8", over: true, stone: true },
]

/* The line is drawn across again, and it drags the mic along a little. */
const motion: IconMotion = {
  slash: draw(16),
  head: swing(5, "8px 12px", { delay: 120 }),
  stand: swing(3, "8px 14px", { delay: 120 }),
}

function MicOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MicOffIcon }
