import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "seat", as: "body", d: "M1.75 7.75h11c0 2.35-1.4 3.75-3.75 3.75H5.5c-2.35 0-3.75-1.4-3.75-3.75Z", low: true, joined: true },
  { part: "hood", as: "body", d: "M7.5 1.75A6 6 0 0 0 1.75 7.75H7.5Z", joined: true, stone: true },
  { part: "handle", as: "line", d: "M12.75 7.75l.6-2.4c.15-.55.45-.85 1.15-.85" },
  { part: "wheels", as: "body", d: "M6.25 13.25a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", joined: true },
  { part: "wheels", as: "body", d: "M11.25 13.25a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", joined: true },
]

/* It rolls along. */
const rolling = nudge(0.7, 0)
const motion: IconMotion = {
  hood: [rolling, pop(0.92, "7.5px 7.75px")],
  seat: rolling,
  handle: rolling,
  wheels: rolling,
}

function StrollerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StrollerIcon }
