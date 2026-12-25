import { Icon, draw, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8 1.5h0c1.4 0 2.5 1.1 2.5 2.5v3.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5v-3.5c0-1.4 1.1-2.5 2.5-2.5Z" },
  { part: "stand", as: "line", d: "M2.75 7.5v.25A5.25 4.75 0 0 0 13.25 7.75V7.5M8 12.5v2", low: true },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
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
