import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "body", d: "M4.25 11.25C5.4 8.5 6 5.6 7.4 3.1c.75-1.35 2.1-1.75 3.85-1.35-.75.6-.9 1.1-.7 1.9.55 2.5 1 4.9 1.7 7.6Z", low: true, joined: true },
  { part: "band", as: "line", d: "M5.1 8.75h6.4", cut: true },
  { part: "brim", as: "body", d: "M1.25 12.6c0-.8.5-1.35 1.35-1.35h10.8c.85 0 1.35.55 1.35 1.35 0 1.15-2.9 1.9-6.75 1.9s-6.75-.75-6.75-1.9Z", joined: true, stone: true },
]

/* It bends at the tip. */
const motion: IconMotion = {
  hat: swing(3.5, "8px 11.25px"),
  band: swing(3.5, "8px 11.25px"),
  brim: settle(0.2),
}

function WitchHatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WitchHatIcon }
