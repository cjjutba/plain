import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stick", as: "line", d: "M8 10v4.5" },
  { part: "candy", as: "body", d: "M12.25 5.75a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", low: true, joined: true },
  { part: "swirl", as: "line", d: "M8 5.75a1.1 1.1 0 0 1 1.1 1.1c0 .9-.9 1.35-1.7 1.1-1.1-.35-1.6-1.4-1.4-2.4.25-1.25 1.35-1.9 2.4-1.8", cut: true, stone: true },
]

/* The swirl spins on its stick. */
const motion: IconMotion = {
  stick: settle(0.3),
  candy: turn(360, "8px 5.75px", { duration: 900 }),
  swirl: turn(360, "8px 5.75px", { duration: 900 }),
}

function LollipopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LollipopIcon }
