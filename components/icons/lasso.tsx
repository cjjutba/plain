import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "loop", as: "line", d: "M4.6 11.2C2.7 10.4 1.5 8.9 1.5 7.1 1.5 4.3 4.4 2 8 2s6.5 2.3 6.5 5.1-2.9 5.1-6.5 5.1c-.25 0-.5 0-.75-.05" },
  { part: "knot", as: "body", d: "M7.25 11.4a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", stone: true },
  { part: "end", as: "line", d: "M5.9 12.9c0 .8-.5 1.35-1.4 1.6" },
]

/* The loop swings and its end follows. */
const motion: IconMotion = {
  loop: swing(5, "6px 12px"),
  knot: settle(0.6),
  end: swing(-12, "5.8px 11.4px"),
}

function LassoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LassoIcon }
