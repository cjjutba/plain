import { Icon, blink, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8 4.6C9 4.6 9.85 4.75 10.6 5.05L12.3 2.75C12.85 2.05 13.9 2.4 13.9 3.3L13.9 8.9C13.9 12.2 11.5 14.4 8 14.4C4.5 14.4 2.1 12.2 2.1 8.9L2.1 3.3C2.1 2.4 3.15 2.05 3.7 2.75L5.4 5.05C6.15 4.75 7 4.6 8 4.6Z", low: true },
  { part: "eyes", as: "line", d: "M5.5 8.25v.6M10.5 8.25v.6", cut: true },
  { part: "nose", as: "line", d: "M6.6 11.1c.5.5 1.1.45 1.4-.25.3.7.9.75 1.4.25", cut: true, stone: true },
]

/* Its ears twitch and it blinks. */
const motion: IconMotion = {
  head: swing(5, "8px 14px"),
  eyes: [swing(5, "8px 14px"), blink("8px 8.5px")],
  nose: swing(5, "8px 14px"),
}

function CatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CatIcon }
