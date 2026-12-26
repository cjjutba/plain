import { Icon, drift, hop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M8 8C9.2 8 9.9 8.8 9.9 9.9C9.9 10.8 10.1 11.2 10.5 11.6L10.5 11.75L8 11.75L5.5 11.75L5.5 11.6C5.9 11.2 6.1 10.8 6.1 9.9C6.1 8.8 6.8 8 8 8Z", cut: true, stone: true },
  { part: "clapper", as: "line", d: "M7.6 13.1h.8", cut: true },
  { part: "line", as: "line", d: "M2.5 6.5h11", lined: true },
  { part: "line", as: "body", d: "M5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6.5h-11V5.25C2.5 3.4 3.4 2.5 5.25 2.5Z", over: true, filled: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", lined: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", over: true, filled: true },
]

/* It reminds you. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  page: settle(0.5, { delay: 260 }),
  line: settle(0.2, { delay: 260 }),
  mark: swing(12, "8px 8px"),
  clapper: drift(0.5),
}

function CalendarBellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarBellIcon }
