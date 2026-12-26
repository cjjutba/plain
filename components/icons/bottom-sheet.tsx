import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M5.5 1.5h5c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-5c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", lined: true },
  { part: "mark", as: "body", d: "M3 9.5h10V12c0 1.65-.85 2.5-2.5 2.5h-5C3.85 14.5 3 13.65 3 12Z", joined: true, stone: true },
  { part: "phone", as: "line", d: "M3 7.5V4C3 2.35 3.85 1.5 5.5 1.5h5C12.15 1.5 13 2.35 13 4v3.5", filled: true },
  { part: "handle", as: "line", d: "M7 11.5h2", cut: true },
]

/* The sheet slides up. */
const motion: IconMotion = {
  phone: settle(0.1),
  mark: stretchY(1.15, "8px 14.5px"),
  handle: nudge(0, -0.45),
}

function BottomSheetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BottomSheetIcon }
