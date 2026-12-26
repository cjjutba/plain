import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M8 6c1.15 2.4 1.4 5.2.9 8.25M5.5 14.5h7" },
  { part: "leaves", as: "line", d: "M8 6C7.1 3.3 4 2.6 1.9 4.75M8 6C5.6 5.6 3.6 7 3.4 9.6M8 6c.9-2.7 4-3.4 6.1-1.25M8 6c2.4-.4 4.4 1 4.6 3.6M8 6c-.35-1.75.1-3.4 1.5-4.5", joined: true, stone: true },
]

/* The leaves sway. */
const motion: IconMotion = {
  trunk: settle(0.2),
  leaves: swing(8, "8px 6px"),
}

function PalmTreeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PalmTreeIcon }
