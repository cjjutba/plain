import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "notes", as: "line", d: "M6 11.75v-7c0-.75.4-1.25 1.15-1.4l5-1.1c.85-.2 1.35.2 1.35 1.05v6.95" },
  { part: "low", as: "body", d: "M6 11.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true, joined: true, stone: true },
  { part: "high", as: "body", d: "M13.5 10.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true, joined: true, stone: true },
]

/* It hops to the beat, the high note a touch late. */
const motion: IconMotion = {
  notes: hop(1.3, "8px 14px"),
  low: hop(1.3, "8px 14px"),
  high: hop(1.3, "8px 14px", { delay: 50 }),
}

function MusicIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MusicIcon }
