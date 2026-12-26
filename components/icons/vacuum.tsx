import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tank", as: "body", d: "M8.5 10.5a3.5 3.5 0 1 1 -7 0a3.5 3.5 0 1 1 7 0Z", low: true, joined: true },
  { part: "tank", as: "line", d: "M5 10.5h.1", cut: true },
  { part: "hose", as: "line", d: "M4.25 7V5c0-2.1 1.1-3.25 3-3.25 1.75 0 2.55.95 3 2.6l2 7.65" },
  { part: "head", as: "body", d: "M11 12h2.5c.62 0 1 .38 1 1v.85c0 .25-.15 .4-.4 .4h-3.7c-.25 0-.4-.15-.4-.4v-.85c0-.62 .38-1 1-1Z", joined: true, stone: true },
  { part: "floor", as: "line", d: "M2 14.25h6.25" },
]

/* It runs over the floor. */
const running = nudge(0.7, 0)
const motion: IconMotion = {
  tank: running,
  hose: running,
  head: [running, stretch(1.12, "12.25px 12px", { delay: 60 })],
}

function VacuumIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VacuumIcon }
