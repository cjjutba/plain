import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M3.25 2.5h4.5c1.09 0 1.75 .67 1.75 1.75v3.5c0 1.09-.66 1.75-1.75 1.75h-4.5c-1.08 0-1.75-.66-1.75-1.75v-3.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "stand", as: "line", d: "M5.5 9.5v4M3.25 13.5h4.5" },
  { part: "tower", as: "body", d: "M12.6 2.5h.8c.68 0 1.1 .42 1.1 1.1v8.8c0 .68-.42 1.1-1.1 1.1h-.8c-.68 0-1.1-.42-1.1-1.1v-8.8c0-.68 .42-1.1 1.1-1.1Z", stone: true },
  { part: "light", as: "line", d: "M13 5h.05", cut: true },
]

/* The screen comes on. */
const humming = settle(0.3)
const motion: IconMotion = {
  screen: humming,
  stand: humming,
  tower: humming,
  light: [humming, pop(0.1, "13.03px 5px")],
}

function DesktopComputerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DesktopComputerIcon }
