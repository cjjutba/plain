import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "book", as: "body", d: "M5.25 10.5h8.25v2c0 1.35-.65 2-2 2H4.75c-1.5 0-2.25-.75-2.25-2 0-1.35 1-2 2.75-2Z", low: true },
  { part: "book", as: "body", d: "M5 1.5h6c1.65 0 2.5.85 2.5 2.5v6.5H5c-1.5 0-2.5.75-2.5 2V4C2.5 2.35 3.35 1.5 5 1.5Z", over: true },
  { part: "title", as: "line", d: "M6 5h4", cut: true, stone: true },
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
