import { Icon, hop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M7.81 8.12C7.93 7.86 8.07 7.86 8.19 8.12L8.69 9.26C8.75 9.39 8.87 9.48 9.01 9.49L10.26 9.62C10.54 9.65 10.58 9.79 10.37 9.97L9.44 10.81C9.34 10.91 9.29 11.05 9.32 11.19L9.58 12.41C9.64 12.69 9.53 12.77 9.28 12.63L8.2 12C8.08 11.93 7.92 11.93 7.8 12L6.72 12.63C6.47 12.77 6.36 12.69 6.42 12.41L6.68 11.19C6.71 11.05 6.66 10.91 6.56 10.81L5.63 9.97C5.42 9.79 5.46 9.65 5.74 9.62L6.99 9.49C7.13 9.48 7.25 9.39 7.31 9.26Z", cut: true, stone: true },
  { part: "line", as: "line", d: "M2.5 6.5h11", lined: true },
  { part: "line", as: "body", d: "M5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6.5h-11V5.25C2.5 3.4 3.4 2.5 5.25 2.5Z", over: true, filled: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", lined: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", over: true, filled: true },
]

/* The star twinkles. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  page: settle(0.5, { delay: 260 }),
  line: settle(0.2, { delay: 260 }),
  mark: turn(72, "8px 10.55px"),
}

function CalendarStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarStarIcon }
