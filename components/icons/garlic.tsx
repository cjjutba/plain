import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bulb", as: "body", d: "M8 1.5L9 1.5C9 3.6 9.5 4.6 11.1 5.9C12.9 7.35 13.75 8.6 13.75 10.25C13.75 12.9 11.8 14.25 8 14.25C4.2 14.25 2.25 12.9 2.25 10.25C2.25 8.6 3.1 7.35 4.9 5.9C6.5 4.6 7 3.6 7 1.5L8 1.5Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M6.1 13.75C4.6 10.9 5.4 7.8 7.1 5.5M9.9 13.75c1.5-2.85.7-5.95-1-8.25", cut: true, stone: true },
]

/* A clove comes loose. */
const motion: IconMotion = {
  bulb: settle(0.6),
  lines: stretch(0.85),
}

function GarlicIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GarlicIcon }
