import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "rest", as: "dot", d: "M5.95 9.1a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "rest", as: "dot", d: "M8.7 9.1a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "rest", as: "dot", d: "M11.45 9.1a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "rest", as: "dot", d: "M5.95 11.9a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "mark", as: "dot", d: "M8.7 11.9a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true, stone: true },
  { part: "line", as: "line", d: "M2.5 6.5h11", lined: true },
  { part: "line", as: "body", d: "M5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6.5h-11V5.25C2.5 3.4 3.4 2.5 5.25 2.5Z", over: true, filled: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", lined: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", over: true, filled: true },
]

/* The days hop up in one go. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  page: settle(0.5, { delay: 260 }),
  line: settle(0.2, { delay: 260 }),
  mark: hop(0.9, "8px 12.5px", { delay: 60 }),
  rest: hop(0.5, "8px 12.5px"),
}

function CalendarDaysIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarDaysIcon }
