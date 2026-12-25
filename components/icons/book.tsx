import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "book", as: "body", d: "M5.75 1.75h4.5c1.95 0 3.25 1.3 3.25 3.25v6c0 2.05-1.2 3.25-3.25 3.25h-4.5c-2.05 0-3.25-1.2-3.25-3.25v-6c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "book", as: "line", d: "M2.9 11.25h10.2", cut: true },
  { part: "title", as: "line", d: "M6 5.25h4", cut: true, stone: true },
]

/* It tips off the shelf and back, and the title is written in again. */
const motion: IconMotion = {
  book: swing(-7, "3px 14px"),
  title: swing(-7, "3px 14px"),
}

function BookIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookIcon }
