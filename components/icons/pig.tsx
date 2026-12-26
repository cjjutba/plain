import { Icon, blink, jiggle, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M3 6.5L2.2 2.9c-.15-.65.3-1.05.95-.9L6.5 2.9Z", low: true },
  { part: "ears", as: "body", d: "M13 6.5l.8-3.6c.15-.65-.3-1.05-.95-.9L9.5 2.9Z", low: true },
  { part: "head", as: "body", d: "M14 8.5a6 6 0 1 1 -12 0a6 6 0 1 1 12 0Z", over: true, low: true },
  { part: "eyes", as: "line", d: "M5.25 7h.1M10.65 7h.1", cut: true },
  { part: "snout", as: "body", d: "M7.25 8.5h1.5c1.09 0 1.75 .67 1.75 1.75v0c0 1.09-.66 1.75-1.75 1.75h-1.5c-1.08 0-1.75-.66-1.75-1.75v0c0-1.08 .67-1.75 1.75-1.75Z", cut: true, lined: true },
  { part: "snout", as: "line", d: "M7.1 10.25h.1M8.8 10.25h.1", cut: true, stone: true },
]

/* It sniffs. */
const motion: IconMotion = {
  ears: jiggle(5, "8px 9px"),
  head: settle(0.3),
  eyes: [settle(0.3), blink("8px 7px")],
  snout: pop(1.12, "8px 10.25px"),
}

function PigIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PigIcon }
