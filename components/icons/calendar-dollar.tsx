import { Icon, hop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M9.5 9.2c-.2-.5-.75-.75-1.5-.75-.85 0-1.4.4-1.4 1 0 1.4 2.9.65 2.9 2.05 0 .65-.6 1.05-1.5 1.05-.8 0-1.35-.3-1.55-.85M8 7.75v.7M8 12.55v.7", cut: true, stone: true },
  { part: "line", as: "line", d: "M2.5 6.5h11", lined: true },
  { part: "line", as: "body", d: "M5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6.5h-11V5.25C2.5 3.4 3.4 2.5 5.25 2.5Z", over: true, filled: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", lined: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", over: true, filled: true },
]

/* It is payday. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  page: settle(0.5, { delay: 260 }),
  line: settle(0.2, { delay: 260 }),
  mark: stretch(0.4, "8px 10.5px"),
}

function CalendarDollarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarDollarIcon }
