import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tip", as: "line", d: "M8 .9v1.85" },
  { part: "hall", as: "body", d: "M2 8.25h12v5c0 .78-.47 1.25-1.25 1.25h-9.5c-.77 0-1.25-.47-1.25-1.25v-5Z", low: true, joined: true },
  { part: "door", as: "line", d: "M6.25 14.25v-1.5C6.25 11.6 7.1 11.2 8 10.4c.9.8 1.75 1.2 1.75 2.35v1.5", cut: true },
  { part: "dome", as: "body", d: "M3.25 8.25C3.1 5.4 6.6 5.1 8 2.75c1.4 2.35 4.9 2.65 4.75 5.5Z", joined: true, stone: true },
]

/* The dome swells a little. */
const motion: IconMotion = {
  tip: nudge(0, -0.6),
  dome: pop(1.07, "8px 8.25px"),
  hall: settle(0.3),
  door: settle(0.3),
}

function MosqueIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MosqueIcon }
