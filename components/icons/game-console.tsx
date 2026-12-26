import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "console", as: "body", d: "M4 4h8c1.71 0 2.75 1.05 2.75 2.75v2.5c0 1.71-1.04 2.75-2.75 2.75h-8c-1.7 0-2.75-1.04-2.75-2.75v-2.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "screen", as: "body", d: "M5.75 6h4.5c.47 0 .75 .29 .75 .75v2.5c0 .47-.29 .75-.75 .75h-4.5c-.46 0-.75-.29-.75-.75v-2.5c0-.46 .29-.75 .75-.75Z", cut: true },
  { part: "buttons", as: "line", d: "M3.1 7v2M12.9 7h.1M12.9 9h.1", cut: true, stone: true },
]

/* The buttons are pressed. */
const motion: IconMotion = {
  console: settle(0.3),
  screen: settle(0.3),
  buttons: [settle(0.3), nudge(0, 0.5)],
}

function GameConsoleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GameConsoleIcon }
