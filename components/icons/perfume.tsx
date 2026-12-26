import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M5.05 2.75h2.4c.5 0 .8 .3 .8 .8v1.4c0 .5-.3 .8-.8 .8h-2.4c-.5 0-.8-.3-.8-.8v-1.4c0-.5 .3-.8 .8-.8Z" },
  { part: "bottle", as: "body", d: "M4.25 5.75h4c1.55 0 2.5 .95 2.5 2.5v3.75c0 1.55-.95 2.5-2.5 2.5h-4c-1.55 0-2.5-.95-2.5-2.5v-3.75c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "label", as: "line", d: "M4.5 10h3.5", cut: true, stone: true },
  { part: "mist", as: "line", d: "M10.75 3.75h.1M12.75 2.25h.1M12.75 5.25h.1M14.5 3.75h.1" },
]

/* A puff of scent comes out. */
const motion: IconMotion = {
  cap: settle(0.7),
  bottle: settle(0.3),
  label: settle(0.3),
  mist: nudge(0.9, 0),
}

function PerfumeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PerfumeIcon }
