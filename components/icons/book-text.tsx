import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "book", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "spine", as: "line", d: "M5 1.75v12.5", low: true, lined: true },
  { part: "spine", as: "body", d: "M4.75 1.5H5v13h-.25C3.35 14.5 2.5 13.65 2.5 12.25v-8.5C2.5 2.35 3.35 1.5 4.75 1.5Z", over: true, low: true, filled: true },
  { part: "mark", as: "line", d: "M7.5 5.25h3.5M7.5 7.75h3.5M7.5 10.25h2", cut: true, stone: true },
]

/* The words appear. */
const motion: IconMotion = {
  book: settle(0.4),
  spine: settle(0.4),
  mark: draw(),
}

function BookTextIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookTextIcon }
