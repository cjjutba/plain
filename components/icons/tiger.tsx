import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M5.5 4a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true, joined: true },
  { part: "ears", as: "body", d: "M14 4a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true, joined: true },
  { part: "head", as: "body", d: "M14 8.25a6 6 0 1 1 -12 0a6 6 0 1 1 12 0Z", over: true, low: true },
  { part: "stripes", as: "line", d: "M8 2.5v2.25M5.9 3.1v1.15M10.1 3.1v1.15M2.25 8.5h1.6M12.15 8.5h1.6", cut: true },
  { part: "eyes", as: "line", d: "M5.75 7.1v.6M10.25 7.1v.6", cut: true },
  { part: "nose", as: "line", d: "M7.25 9.5h1.5M8 9.6v1M6.25 11.1c.7.5 1.25.35 1.75-.5.5.85 1.05 1 1.75.5", cut: true, stone: true },
]

/* The tiger looks up. */
const motion: IconMotion = {
  ears: settle(0.5),
  head: settle(0.4),
  stripes: settle(0.4),
  eyes: [settle(0.4), blink("8px 7.4px")],
  nose: settle(0.7),
}

function TigerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TigerIcon }
