import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sock", as: "body", d: "M6.5 1.5h5.25c.5 0 .75.25.75.75V8c0 1.05-.35 1.85-1.15 2.5l-3.7 3.2c-1.4 1.15-3.3 1-4.35-.25S2.4 10.5 3.75 9.4L5 8.35c.5-.4.75-.85.75-1.5v-4.6c0-.5.25-.75.75-.75Z", low: true, joined: true },
  { part: "cuff", as: "line", d: "M6 4.5h6.25", cut: true },
  { part: "toe", as: "line", d: "M4 9.5c1.6.15 2.75 1.4 2.75 3.1", cut: true, stone: true },
]

/* The toes wiggle. */
const motion: IconMotion = {
  sock: swing(6, "9px 2px"),
  cuff: swing(6, "9px 2px"),
  toe: swing(6, "9px 2px"),
}

function SockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SockIcon }
