import { Icon, hop, pop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M7.25 14.5h-2c-1.85 0-2.75-.9-2.75-2.75v-6.5C2.5 3.4 3.4 2.5 5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75v1.6H7.9c-.4 0-.65.25-.65.65Z", low: true, filled: true },
  { part: "page", as: "line", d: "M6 14.5h-.75c-1.85 0-2.75-.9-2.75-2.75v-6.5C2.5 3.4 3.4 2.5 5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6", lined: true, joined: true },
  { part: "line", as: "line", d: "M2.5 6.5H7", lined: true },
  { part: "line", as: "body", d: "M5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6.5h-11V5.25C2.5 3.4 3.4 2.5 5.25 2.5Z", over: true, filled: true },
  { part: "clock", as: "body", d: "M14.5 11a3.5 3.5 0 1 1 -7 0a3.5 3.5 0 1 1 7 0Z", over: true },
  { part: "hands", as: "line", d: "M11 9.25V11l1.25.75", cut: true, stone: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", lined: true, joined: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", over: true, filled: true },
]

/* The hand of the clock goes round. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  page: settle(0.5, { delay: 260 }),
  line: settle(0.2, { delay: 260 }),
  clock: pop(0.92, "11px 11px"),
  hands: turn(360, "11px 11px"),
}

function CalendarClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarClockIcon }
