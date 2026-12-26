import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pump", as: "body", d: "M4.5 1.5h3c1.4 0 2.25 .86 2.25 2.25v10.75h-7.5v-10.75c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "screen", as: "body", d: "M4.95 3.75h2.1c.43 0 .7 .27 .7 .7v1.6c0 .43-.27 .7-.7 .7h-2.1c-.43 0-.7-.27-.7-.7v-1.6c0-.43 .27-.7 .7-.7Z", cut: true },
  { part: "base", as: "line", d: "M1.25 14.5h9.5" },
  { part: "hose", as: "line", d: "M9.75 8.5h.5c.65 0 1 .35 1 1v1.75a1.4 1.4 0 0 0 2.8 0V6c0-.5-.15-.9-.5-1.25L11.75 3", stone: true },
]

/* The nozzle is lifted. */
const motion: IconMotion = {
  pump: settle(0.3),
  screen: settle(0.3),
  base: settle(0.2),
  hose: nudge(0, -0.8),
}

function FuelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FuelIcon }
