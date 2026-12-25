import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bottom", as: "body", d: "M3.5 10.5h9c1.24 0 2 .76 2 2v0c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v0c0-1.24 .76-2 2-2Z", low: true },
  { part: "middle", as: "body", d: "M5 6.5h6c1.24 0 2 .76 2 2v0c0 1.24-.76 2-2 2h-6c-1.24 0-2-.76-2-2v0c0-1.24 .76-2 2-2Z", low: true },
  { part: "top", as: "body", d: "M6.85 2.75h2.3c1.15 0 1.85 .7 1.85 1.85v.05c0 1.15-.7 1.85-1.85 1.85h-2.3c-1.15 0-1.85-.7-1.85-1.85v-.05c0-1.15 .7-1.85 1.85-1.85Z", stone: true },
]

/* The top stone wobbles. */
const motion: IconMotion = {
  bottom: settle(0.2),
  middle: settle(0.3),
  top: swing(9, "8px 6.5px"),
}

function MassageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MassageIcon }
