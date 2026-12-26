import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "big", as: "body", d: "M5.77 4.13C6.07 3.58 6.45 3.58 6.76 4.11L11.59 12.14C11.9 12.67 11.72 13 11.1 13L1.9 13C1.28 13 1.08 12.67 1.38 12.12Z", low: true, joined: true },
  { part: "edge", as: "line", d: "M6.4 4l1.85 8.75", cut: true },
  { part: "small", as: "body", d: "M11.12 8.36C11.42 7.89 11.78 7.89 12.08 8.36L14.52 12.24C14.82 12.71 14.66 13 14.1 13L9.1 13C8.54 13 8.38 12.71 8.68 12.24Z", over: true, stone: true },
]

/* The sun moves over them. */
const motion: IconMotion = {
  big: settle(0.4),
  edge: settle(0.4),
  small: settle(0.6, { delay: 80 }),
}

function PyramidsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PyramidsIcon }
