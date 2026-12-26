import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "day", as: "body", d: "M9.25 9h1c.47 0 .75 .29 .75 .75v1c0 .47-.29 .75-.75 .75h-1c-.46 0-.75-.29-.75-.75v-1c0-.46 .29-.75 .75-.75Z", cut: true, stone: true },
  { part: "line", as: "line", d: "M2.5 6.5h11", lined: true },
  { part: "line", as: "body", d: "M5.25 2.5h5.5c1.85 0 2.75.9 2.75 2.75V6.5h-11V5.25C2.5 3.4 3.4 2.5 5.25 2.5Z", over: true, filled: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", lined: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5", over: true, filled: true },
]

/* The day hops into place as the rings lift and the page gives. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  day: hop(0.8, "10px 11.6px", { delay: 60 }),
  page: settle(0.5, { delay: 260 }),
  line: settle(0.2, { delay: 260 }),
}

function CalendarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarIcon }
