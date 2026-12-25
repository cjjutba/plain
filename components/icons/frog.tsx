import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "eyes", as: "body", d: "M6.85 4.5a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true },
  { part: "eyes", as: "body", d: "M13.65 4.5a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true },
  { part: "head", as: "body", d: "M8 4.75c4.1 0 6.5 1.6 6.5 4.35 0 3-2.5 4.65-6.5 4.65S1.5 12.1 1.5 9.1C1.5 6.35 3.9 4.75 8 4.75Z", over: true, low: true },
  { part: "mouth", as: "line", d: "M4 9.5c2.4 1.75 5.6 1.75 8 0", cut: true, stone: true },
]

/* It jumps. */
const motion: IconMotion = {
  eyes: hop(1.1, "8px 13.75px"),
  head: hop(1.1, "8px 13.75px"),
  mouth: hop(1.1, "8px 13.75px"),
}

function FrogIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FrogIcon }
