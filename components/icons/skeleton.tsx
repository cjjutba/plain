import { Icon, blink, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "body", d: "M6.65 6.25a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", cut: true, stone: true },
  { part: "text", as: "line", d: "M8.75 6.25h3M4.25 10.5h7.5", cut: true },
]

/* It waits for the content. */
const motion: IconMotion = {
  card: settle(0.2),
  mark: blink("5.25px 6.25px"),
  text: stretch(0.85, "4.25px 8px"),
}

function SkeletonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SkeletonIcon }
