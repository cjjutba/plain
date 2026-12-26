import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "base", as: "line", d: "M1.5 4h13" },
  { part: "dome", as: "body", d: "M3 4h10v3.5c0 2.9-2.1 5-5 5s-5-2.1-5-5Z", low: true, joined: true },
  { part: "lens", as: "body", d: "M9.9 8.25a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z", cut: true, stone: true },
]

/* It looks around. */
const motion: IconMotion = {
  base: settle(0.1),
  dome: settle(0.2),
  lens: nudge(1.1, 0),
}

function DomeCameraIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DomeCameraIcon }
