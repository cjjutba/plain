import { Icon, nudge, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M5.5 2h5.25c.65 0 1 .35 1 1v2.25h-3V4.25H5.5Z", joined: true, stone: true },
  { part: "lever", as: "line", d: "M7.25 4.25c0 1.1-.35 1.9-1.1 2.4", stone: true },
  { part: "bottle", as: "body", d: "M8.75 5.25h3c0 1.35 1.75 1.75 1.75 3.75v3.25c0 1.5-.75 2.25-2.25 2.25h-2c-1.5 0-2.25-.75-2.25-2.25V9c0-2 1.75-2.4 1.75-3.75Z", low: true, joined: true },
  { part: "label", as: "line", d: "M9.25 10.75h2", cut: true },
  { part: "mist", as: "line", d: "M3.25 3.25h.1M1.5 1.75h.1M1.5 4.75h.1" },
]

/* It sprays a little mist. */
const motion: IconMotion = {
  head: settle(0.3),
  lever: twist(-14, "7.25px 4.25px"),
  bottle: settle(0.3),
  label: settle(0.3),
  mist: nudge(-0.9, 0, { delay: 90 }),
}

function SprayBottleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SprayBottleIcon }
