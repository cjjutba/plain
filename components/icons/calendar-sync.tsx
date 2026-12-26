import { Icon, hop, pop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M5.6 9.9C5.9 8.9 6.8 8.3 8 8.3c.95 0 1.7.35 2.2 1M10.4 10.9c-.3 1-1.2 1.6-2.4 1.6-.95 0-1.7-.35-2.2-1M10.4 8.2v1.3H9.1M5.6 12.6v-1.3h1.3", cut: true, stone: true },
  { part: "line", as: "line", d: "M2.5 6.5h11", lined: true },
  { part: "line", as: "body", d: "M5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6.5h-11V5.25C2.5 3.4 3.4 2.5 5.25 2.5Z", over: true, filled: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", lined: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", over: true, filled: true },
]

/* It comes round again. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  page: settle(0.5, { delay: 260 }),
  line: settle(0.2, { delay: 260 }),
  mark: [pop(0.76, "8px 10.4px"), turn(180, "8px 10.4px")],
}

function CalendarSyncIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarSyncIcon }
