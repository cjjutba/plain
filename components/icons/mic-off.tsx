import { Icon, draw, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M7.9 1.5h.2c1.53 0 2.55 1.02 2.55 2.55v2.5c0 1.67-.98 2.65-2.65 2.65h0c-1.67 0-2.65-.98-2.65-2.65v-2.5c0-1.53 1.02-2.55 2.55-2.55Z" },
  { part: "stand", as: "line", d: "M2.4 7.6c.25 3 2.3 4.7 5.6 4.7s5.35-1.7 5.6-4.7M8 12.3v2.2" },
  { part: "slash", as: "line", d: "M2.4 2.6c3.4 4 6.9 7.5 11.2 10.8", over: true, stone: true },
]

/* The line is drawn across again, and it drags the mic along a little. */
const motion: IconMotion = {
  slash: draw(),
  head: swing(5, "8px 12px", { delay: 120 }),
  stand: swing(3, "8px 14px", { delay: 120 }),
}

function MicOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MicOffIcon }
