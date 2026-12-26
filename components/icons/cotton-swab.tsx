import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stick", as: "line", d: "M9.98 6.02l-3.96 3.96" },
  { part: "ends", as: "body", d: "M13.3 2.7l0 0c.77 .77 .76 1.71 0 2.47l-.88 .88c-.77 .77-1.7 .77-2.47 0l0 0c-.76-.76-.77-1.7 0-2.47l.88-.88c.76-.76 1.71-.76 2.47 0Z", joined: true, stone: true },
  { part: "ends", as: "body", d: "M6.06 9.94l0 0c.77 .77 .76 1.71 0 2.47l-.88 .88c-.77 .77-1.7 .77-2.47 0l0 0c-.76-.76-.77-1.7 0-2.47l.88-.88c.76-.76 1.71-.76 2.47 0Z", low: true, joined: true },
]

/* It turns between the fingers. */
const motion: IconMotion = {
  stick: swing(-14),
  ends: swing(-14),
}

function CottonSwabIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CottonSwabIcon }
