import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "times", as: "line", d: "M1.75 3h1.5M1.75 8h1.5M1.75 13h1.5" },
  { part: "one", as: "body", d: "M6.5 1.5h7c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", low: true },
  { part: "mark", as: "body", d: "M6.5 6.5h7c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", stone: true },
  { part: "three", as: "body", d: "M6.5 11.5h7c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", low: true },
]

/* The day fills in. */
const motion: IconMotion = {
  times: settle(0.2),
  one: nudge(0.7, 0),
  mark: nudge(0.7, 0, { delay: 60 }),
  three: nudge(0.7, 0, { delay: 120 }),
}

function ScheduleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScheduleIcon }
