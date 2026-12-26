import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "nib", as: "body", d: "M12.83 3.22L11.45 9.33C11.25 10.06 10.99 10.45 10.4 10.78L6.52 12.69L4.94 11.11L3.36 9.53L5.27 5.65C5.6 5.06 5.99 4.8 6.72 4.6L12.83 3.22Z", low: true, joined: true },
  { part: "slit", as: "line", d: "M12.67 3.38l-3.62 3.62", cut: true },
  { part: "eye", as: "body", d: "M8.89 8.61a1.02 1.02 0 1 1 -1.45-1.45a1.02 1.02 0 1 1 1.45 1.45Z", cut: true, joined: true },
  { part: "base", as: "body", d: "M3.43 9.6l3.03 3.03c.33 .33 .33 .72 0 1.05l-.76 .76c-.33 .33-.72 .33-1.05 0l-3.03-3.03c-.33-.33-.33-.72 0-1.05l.76-.76c.33-.33 .72-.33 1.05 0Z", joined: true, stone: true },
]

/* It follows the curve. */
const motion: IconMotion = {
  nib: swing(-10, "14px 2px"),
  slit: swing(-10, "14px 2px"),
  eye: swing(-10, "14px 2px"),
  base: swing(-10, "14px 2px"),
}

function PenToolIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PenToolIcon }
