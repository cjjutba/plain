import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M4.6 5V3.6c0-1.2.65-1.85 1.85-1.85h3.1c1.2 0 1.85.65 1.85 1.85V5" },
  { part: "printer", as: "body", d: "M4.5 5.1h7c1.65 0 2.75 1.1 2.75 2.75v.9c0 1.89-1.11 3-3 3h-6.5c-1.89 0-3-1.11-3-3v-.9c0-1.65 1.1-2.75 2.75-2.75Z" },
  { part: "sheet", as: "body", d: "M5.75 9.4h4.5c.75 0 1.25 .5 1.25 1.25v1.2c0 1.51-.89 2.4-2.4 2.4h-2.2c-1.51 0-2.4-.89-2.4-2.4v-1.2c0-.75 .5-1.25 1.25-1.25Z", over: true, stone: true },
]

/* The sheet is pulled in and feeds back out. */
const motion: IconMotion = {
  sheet: nudge(0, 1),
  top: nudge(0, 0.8),
  printer: settle(0.3),
}

function PrinterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PrinterIcon }
