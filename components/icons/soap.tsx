import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "soap", as: "body", d: "M4.25 7.75h7.5c1.71 0 2.75 1.05 2.75 2.75v.75c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-.75c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "line", d: "M5.5 10.9h5", cut: true, stone: true },
  { part: "big", as: "body", d: "M12.4 3.75a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z" },
  { part: "small", as: "body", d: "M6.7 4.75a1.2 1.2 0 1 1 -2.4 0a1.2 1.2 0 1 1 2.4 0Z" },
]

/* The bubbles rise. */
const motion: IconMotion = {
  soap: settle(0.3),
  mark: settle(0.3),
  big: nudge(0, -0.8),
  small: nudge(0, -0.8, { delay: 80 }),
}

function SoapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SoapIcon }
