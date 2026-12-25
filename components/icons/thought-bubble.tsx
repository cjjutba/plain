import { Icon, blink, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.91 10.75C3.11 10.75 1.83 9.51 1.83 7.85c0-1.47 .95-2.56 2.38-2.85C4.58 2.77 6.2 1.25 8.38 1.25c2.23 0 3.85 1.52 4.09 3.7c1.05 .33 1.71 1.33 1.71 2.61c0 1.9-1.28 3.18-3.18 3.18Z", low: true },
  { part: "dots", as: "line", d: "M5.75 6.75h.1M8 6.75h.1M10.25 6.75h.1", cut: true, stone: true },
  { part: "low", as: "dot", d: "M5.25 12.9a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
]

/* A thought comes up. */
const motion: IconMotion = {
  cloud: nudge(0, -0.6),
  dots: blink("8px 6.75px"),
  low: nudge(0, -0.9),
}

function ThoughtBubbleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ThoughtBubbleIcon }
