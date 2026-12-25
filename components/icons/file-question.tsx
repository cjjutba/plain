import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 1.75h3c.8 0 1.45.27 2 .8l2.2 2.2c.53.55.8 1.2.8 2v2.6c0 3.2-1.7 4.9-4.9 4.9h-.7c-3.2 0-4.9-1.7-4.9-4.9v-5.1c0-1.55 1-2.5 2.5-2.5Z" },
  { part: "mark", as: "line", d: "M6.35 7.1c.15-.95.75-1.45 1.65-1.45.95 0 1.65.6 1.65 1.45 0 1.1-1.65 1.3-1.65 2.4", cut: true },
  { part: "mark", as: "dot", d: "M6.97 11.6a1.03 1.03 0 1 0 2.07 0a1.03 1.03 0 1 0 -2.07 0Z", cut: true, stone: true },
]

/* The mark tilts its head on the page, one way and then the other. */
const motion: IconMotion = {
  mark: swing(14, "8px 9px"),
}

function FileQuestionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileQuestionIcon }
