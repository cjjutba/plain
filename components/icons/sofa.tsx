import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M3 6.25V5.5C3 3.85 3.85 3 5.5 3h5c1.65 0 2.5.85 2.5 2.5v.75", low: true, joined: true, fill: "M3 9V5.5C3 3.85 3.85 3 5.5 3h5c1.65 0 2.5.85 2.5 2.5V9Z" },
  { part: "seam", as: "line", d: "M8 3.25V9", cut: true },
  { part: "seat", as: "body", d: "M2.9 6.5c.85 0 1.35.5 1.35 1.35V9h7.5V7.85c0-.85.5-1.35 1.35-1.35s1.4.5 1.4 1.35V10c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V7.85c0-.85.55-1.35 1.4-1.35Z", over: true, stone: true },
  { part: "feet", as: "line", d: "M4 12.75v1M12 12.75v1" },
]

/* The cushions sink and come back up. */
const motion: IconMotion = {
  back: settle(0.4),
  seam: settle(0.4),
  seat: settle(0.8),
  feet: settle(0.1),
}

function SofaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SofaIcon }
