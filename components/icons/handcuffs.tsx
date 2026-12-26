import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cuffs", as: "body", d: "M7.3 10.4a2.9 2.9 0 1 1 -5.8 0a2.9 2.9 0 1 1 5.8 0Z", low: true, lined: true, joined: true },
  { part: "cuffs", as: "line", d: "M7.3 10.4a2.9 2.9 0 1 1 -5.8 0a2.9 2.9 0 1 1 5.8 0Z", filled: true },
  { part: "cuffs2", as: "line", d: "M14.5 10.4a2.9 2.9 0 1 1 -5.8 0a2.9 2.9 0 1 1 5.8 0Z", joined: true },
  { part: "chain", as: "line", d: "M5.9 7.6C6 5.9 6.75 4.75 8 4.75s2 1.15 2.1 2.85", stone: true },
]

/* They click shut. */
const motion: IconMotion = {
  cuffs: swing(8, "5.9px 7.6px"),
  "cuffs2": swing(-8, "10.1px 7.6px"),
  chain: settle(0.4),
}

function HandcuffsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HandcuffsIcon }
