import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trigger", as: "body", d: "M5.5 2h5c.85 0 1.25.4 1.25 1.25v2h-5L5.5 4.5Z", stone: true },
  { part: "trigger", as: "line", d: "M7.5 5.25c0 .9-.35 1.5-1.1 1.9", stone: true },
  { part: "bottle", as: "body", d: "M8.75 5.25h3c0 1.35 1.75 1.75 1.75 3.75v3.25c0 1.5-.75 2.25-2.25 2.25h-2c-1.5 0-2.25-.75-2.25-2.25V9c0-2 1.75-2.4 1.75-3.75Z", low: true },
  { part: "label", as: "line", d: "M9.25 10.75h2", cut: true },
  { part: "mist", as: "line", d: "M3.25 3.25h.1M1.5 1.75h.1M1.5 4.75h.1" },
]

/* It sprays a little mist. */
const motion: IconMotion = {
  trigger: nudge(0.5, 0),
  bottle: settle(0.3),
  label: settle(0.3),
  mist: nudge(-0.9, 0),
}

function SprayBottleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SprayBottleIcon }
