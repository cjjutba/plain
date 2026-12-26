import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dish", as: "body", d: "M2.6 5.1l8.3 8.3c.4.4.3.95-.2 1.15-2.65 1.05-5.35.55-7.2-1.3-1.8-1.8-2.35-4.5-1.3-7.2.2-.5.7-.6 1.1-.2", low: true, joined: true },
  { part: "arm", as: "line", d: "M6.75 9.25l2.5-2.5" },
  { part: "near", as: "line", d: "M9 3.75a3.25 3.25 0 0 1 3.25 3.25", stone: true },
  { part: "far", as: "line", d: "M9 1.25A5.75 5.75 0 0 1 14.75 7", stone: true },
]

/* The dish turns and catches the signal. */
const motion: IconMotion = {
  dish: swing(-6, "5px 11px"),
  arm: swing(-6, "5px 11px"),
  near: pop(1.15, "9px 7px"),
  far: pop(1.1, "9px 7px", { delay: 80 }),
}

function SatelliteDishIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SatelliteDishIcon }
