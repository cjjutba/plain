import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tape", as: "body", d: "M3.5 3h9c1.24 0 2 .76 2 2v6c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-6c0-1.24 .76-2 2-2Z", low: true },
  { part: "reels", as: "line", d: "M6.5 7.25a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0ZM12 7.25a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", cut: true, stone: true },
  { part: "window", as: "line", d: "M5 12.75l.75-1.75h4.5l.75 1.75", cut: true },
]

/* The reels turn. */
const motion: IconMotion = {
  tape: settle(0.3),
  reels: blink("8px 7.25px"),
  window: settle(0.3),
}

function CassetteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CassetteIcon }
