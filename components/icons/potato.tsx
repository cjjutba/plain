import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "potato", as: "body", d: "M4.6 3.6c2.5-1.7 6.9-1.5 8.8.7 1.9 2.2 1.2 5.8-1.2 7.6-2.4 1.85-6.7 2.2-9 .3-2.4-2-1.3-6.8 1.4-8.6Z", low: true },
  { part: "eyes", as: "line", d: "M6 6.5h.1M10 5.75h.1M8.5 9.25h.1M5.25 10h.1", cut: true, stone: true },
]

/* It rolls over. */
const motion: IconMotion = {
  potato: swing(-10),
  eyes: swing(-10),
}

function PotatoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PotatoIcon }
