import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "book", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "spine", as: "line", d: "M5 1.75v12.5", low: true, lined: true },
  { part: "spine", as: "body", d: "M4.75 1.5H5v13h-.25C3.35 14.5 2.5 13.65 2.5 12.25v-8.5C2.5 2.35 3.35 1.5 4.75 1.5Z", over: true, low: true, filled: true },
  { part: "mark", as: "body", d: "M9.25 6.73C9.45 6.3 9.85 6.05 10.27 6.05C10.95 6.05 11.46 6.59 11.46 7.32C11.46 8.34 10.68 9.19 9.56 9.9C9.45 9.97 9.35 10.01 9.25 10.01C9.15 10.01 9.05 9.97 8.94 9.9C7.82 9.19 7.04 8.34 7.04 7.32C7.04 6.59 7.55 6.05 8.23 6.05C8.66 6.05 9.05 6.3 9.25 6.73Z", cut: true, stone: true },
]

/* A favourite one. */
const motion: IconMotion = {
  book: settle(0.4),
  spine: settle(0.4),
  mark: beat("9.25px 8px"),
}

function BookHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookHeartIcon }
