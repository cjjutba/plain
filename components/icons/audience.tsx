import { Icon, hop, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "corners", as: "line", d: "M1.5 5V4c0-1.65.85-2.5 2.5-2.5h1M11 1.5h1c1.65 0 2.5.85 2.5 2.5v1M14.5 11v1c0 1.65-.85 2.5-2.5 2.5h-1M5 14.5H4c-1.65 0-2.5-.85-2.5-2.5v-1" },
  { part: "head", as: "body", d: "M9.6 5.9a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", stone: true },
  { part: "body", as: "body", d: "M8 9.1C10.1 9.1 11.25 9.85 11.25 11.05C11.25 11.55 10.95 11.75 10.5 11.75L8 11.75L5.5 11.75C5.05 11.75 4.75 11.55 4.75 11.05C4.75 9.85 5.9 9.1 8 9.1Z", stone: true },
]

/* The right people. */
const motion: IconMotion = {
  corners: pop(0.93),
  head: hop(0.6, "8px 8px"),
  body: settle(0.3),
}

function AudienceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AudienceIcon }
