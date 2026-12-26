import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "book", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "spine", as: "line", d: "M5 1.75v12.5", low: true, lined: true },
  { part: "spine", as: "body", d: "M4.75 1.5H5v13h-.25C3.35 14.5 2.5 13.65 2.5 12.25v-8.5C2.5 2.35 3.35 1.5 4.75 1.5Z", over: true, low: true, filled: true },
  { part: "mark", as: "line", d: "M9.25 6.1v3.8M7.35 8h3.8", cut: true, stone: true },
]

/* One more book. */
const motion: IconMotion = {
  book: settle(0.4),
  spine: settle(0.4),
  mark: turn(90, "9.25px 8px"),
}

function BookPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookPlusIcon }
