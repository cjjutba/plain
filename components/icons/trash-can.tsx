import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "knob", as: "line", d: "M8 2v-.25", stone: true },
  { part: "lid", as: "body", d: "M2.5 5c.35-1.95 1.9-3 5.5-3s5.15 1.05 5.5 3Z", joined: true, stone: true },
  { part: "bin", as: "body", d: "M3.25 5h9.5l-.65 7.4c-.1 1.4-.85 2.1-2.2 2.1H6.1c-1.35 0-2.1-.7-2.2-2.1Z", low: true },
  { part: "ribs", as: "line", d: "M6.4 7.75l.25 4M9.6 7.75l-.25 4", cut: true },
]

/* The lid opens. */
const motion: IconMotion = {
  knob: tip(16, "13px 5px"),
  lid: tip(16, "13px 5px"),
  bin: settle(0.3, { delay: 390 }),
  ribs: settle(0.3, { delay: 390 }),
}

function TrashCanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrashCanIcon }
