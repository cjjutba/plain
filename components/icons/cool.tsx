import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "dot", d: "M3.4 5.5h9.2c.3 0 .5.2.5.5v.35c0 1.2-.85 2.05-2.05 2.05S9 7.55 9 6.5H7c0 1.05-.85 1.9-2.05 1.9S2.9 7.55 2.9 6.35V6c0-.3.2-.5.5-.5Z", cut: true, stone: true },
  { part: "mouth", as: "line", d: "M5.75 10.5c.55.75 1.3 1.1 2.25 1.1s1.7-.35 2.25-1.1", cut: true },
]

/* The shades slide down. */
const motion: IconMotion = {
  face: settle(0.2),
  eyes: nudge(0, 0.9),
  mouth: settle(0.2),
}

function CoolIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoolIcon }
