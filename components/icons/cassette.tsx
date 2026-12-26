import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tape", as: "body", d: "M3.5 3h9c1.24 0 2 .76 2 2v6c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-6c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "left", as: "line", d: "M6.5 7.25a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", cut: true, stone: true },
  { part: "right", as: "line", d: "M12 7.25a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", cut: true, stone: true },
  { part: "window", as: "line", d: "M5 12.75l.75-1.75h4.5l.75 1.75", cut: true },
]

/* The tape winds from one reel to the other. */
const motion: IconMotion = {
  tape: settle(0.2),
  left: pop(0.7, "5.25px 7.25px"),
  right: pop(1.22, "10.75px 7.25px"),
  window: settle(0.2),
}

function CassetteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CassetteIcon }
