import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pole", as: "line", d: "M8 1.25v6.25" },
  { part: "mop", as: "body", d: "M5.25 9.5h5.5l2.2 3.6c.45.75.1 1.4-.75 1.4h-8.4c-.85 0-1.2-.65-.75-1.4Z", low: true, joined: true },
  { part: "strings", as: "line", d: "M6.6 12v2.25M9.4 12v2.25", cut: true },
  { part: "clamp", as: "body", d: "M5.95 7.5h4.1c.43 0 .7 .27 .7 .7v.6c0 .43-.27 .7-.7 .7h-4.1c-.43 0-.7-.27-.7-.7v-.6c0-.43 .27-.7 .7-.7Z", joined: true, stone: true },
]

/* It sweeps from side to side. */
const motion: IconMotion = {
  pole: swing(9, "8px 1.5px"),
  clamp: swing(9, "8px 1.5px"),
  mop: swing(9, "8px 1.5px"),
  strings: swing(9, "8px 1.5px"),
}

function MopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MopIcon }
