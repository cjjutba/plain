import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M3 6.5L1.9 5.4c-.7-.75-.4-1.7.6-1.85L12.5 2c1.2-.2 2 .5 2 1.7v2.8Z", low: true },
  { part: "filling", as: "line", d: "M1.75 9c1 0 1 .75 2.1.75S4.9 9 5.95 9 7 9.75 8.05 9.75 9.1 9 10.15 9s1.05.75 2.1.75S13.3 9 14.25 9", stone: true },
  { part: "bottom", as: "body", d: "M2.1 11.75h11.8c.37 0 .6 .23 .6 .6v.8c0 .68-.42 1.1-1.1 1.1h-10.8c-.68 0-1.1-.42-1.1-1.1v-.8c0-.37 .23-.6 .6-.6Z", low: true },
]

/* The filling is squeezed. */
const motion: IconMotion = {
  top: nudge(0, 0.7),
  filling: stretch(1.06),
  bottom: nudge(0, -0.4),
}

function SandwichIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SandwichIcon }
