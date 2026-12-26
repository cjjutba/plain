import { Icon, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "crown", as: "body", d: "M8 3c2.6 0 3.9 1.9 4.25 6.25h-8.5C4.1 4.9 5.4 3 8 3Z", low: true, joined: true },
  { part: "ribbon", as: "line", d: "M4 7.25h8", cut: true, stone: true },
  { part: "brim", as: "body", d: "M3.75 9.25h8.5c1.6 0 2.4.45 2.4 1.2C14.65 11.9 11.9 13 8 13s-6.65-1.1-6.65-2.55c0-.75.8-1.2 2.4-1.2Z", low: true, joined: true },
]

/* The brim flaps in the wind. */
const motion: IconMotion = {
  crown: swing(6, "8px 12px"),
  ribbon: swing(6, "8px 12px"),
  brim: stretch(1.06, "8px 11px"),
}

function SunHatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SunHatIcon }
