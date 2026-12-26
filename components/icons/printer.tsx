import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M4.5 5.5V3.25C4.5 2 5 1.5 6.25 1.5h3.5c1.25 0 1.75.5 1.75 1.75V5.5", low: true },
  { part: "printer", as: "body", d: "M4 5.5h8c1.55 0 2.5 .95 2.5 2.5v1.5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-1.5c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "sheet", as: "body", d: "M5.25 9.5h5.5c.47 0 .75 .29 .75 .75v2.75c0 .93-.57 1.5-1.5 1.5h-4c-.93 0-1.5-.57-1.5-1.5v-2.75c0-.46 .29-.75 .75-.75Z", over: true, stone: true },
]

/* The sheet is pulled in and feeds back out. */
const motion: IconMotion = {
  top: stretchY(0.8, "8px 5.5px"),
  sheet: nudge(0, 1),
}

function PrinterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PrinterIcon }
