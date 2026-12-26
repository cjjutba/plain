import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cactus", as: "body", d: "M6 13.5V10H5c-1.75 0-2.75-1-2.75-2.75V6.4c0-.7.4-1.15 1-1.15s1 .45 1 1.15v.75c0 .55.3.85.85.85H6V3.5c0-1.3.7-2 2-2s2 .7 2 2v6h.9c.55 0 .85-.3.85-.85V7.4c0-.7.4-1.15 1-1.15s1 .45 1 1.15v1.35c0 1.75-1 2.75-2.75 2.75h-1v2Z", low: true, joined: true },
  { part: "spines", as: "line", d: "M8 4.5v.75M8 7.75v.75M8 11v.75", cut: true, stone: true },
  { part: "sand", as: "line", d: "M3 14.25h10" },
]

/* It shivers. */
const motion: IconMotion = {
  cactus: jiggle(3, "8px 14px"),
  spines: jiggle(3, "8px 14px"),
  sand: settle(0.1),
}

function CactusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CactusIcon }
