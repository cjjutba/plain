import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sweater", as: "body", d: "M5 4.5L2.6 5.9c-.5.3-.75.7-.8 1.25l-.3 5.1c0 .5.25.75.75.75h1.5v.5c0 .65.35 1 1 1h6.5c.65 0 1-.35 1-1V13h1.5c.5 0 .75-.25.75-.75l-.3-5.1c-.05-.55-.3-.95-.8-1.25L11 4.5Z", low: true, joined: true },
  { part: "arms", as: "line", d: "M3.75 13V9M12.25 13V9", cut: true },
  { part: "pocket", as: "line", d: "M5.75 12l.75-1.75h3l.75 1.75", cut: true },
  { part: "hood", as: "body", d: "M8 1.5C9.9 1.5 11 2.6 11 4.5C11 6 9.6 6.75 8 8C6.4 6.75 5 6 5 4.5C5 2.6 6.1 1.5 8 1.5Z", over: true, stone: true },
]

/* The hood is pulled up. */
const motion: IconMotion = {
  sweater: settle(0.4),
  arms: settle(0.4),
  pocket: settle(0.4),
  hood: hop(0.8, "8px 7px"),
}

function HoodieIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HoodieIcon }
