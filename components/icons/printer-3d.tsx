import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M2.5 14.5V4c0-1.65.85-2.5 2.5-2.5h6c1.65 0 2.5.85 2.5 2.5v10.5", low: true, joined: true },
  { part: "bed", as: "line", d: "M1.5 14.5h13", joined: true },
  { part: "nozzle", as: "line", d: "M8 1.75v2.5M6.5 4.5h3v1.25L8 7.25 6.5 5.75Z" },
  { part: "print", as: "body", d: "M7.57 9.8C7.84 9.46 8.16 9.46 8.43 9.8L10.32 12.2C10.59 12.54 10.48 12.75 10.05 12.75L5.95 12.75C5.52 12.75 5.41 12.54 5.68 12.2Z", stone: true },
]

/* It prints layer by layer. */
const motion: IconMotion = {
  frame: settle(0.1),
  bed: settle(0.1),
  nozzle: nudge(1.2, 0),
  print: stretchY(0.5, "8px 12.75px"),
}

function Printer3dIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { Printer3dIcon }
