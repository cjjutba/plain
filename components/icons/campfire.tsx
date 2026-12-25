import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flame", as: "body", d: "M8.2 1.4c.4 2 3.4 3 3.4 6 0 2.1-1.5 3.35-3.6 3.35S4.4 9.4 4.4 7.35c0-1.35.65-2.2 1.35-2.9.25.75.6 1.2 1.15 1.35-.2-1.65.15-3.2 1.3-4.4Z", stone: true },
  { part: "logs", as: "line", d: "M2.25 14.5L13.75 12M2.25 12l3.5.75M13.75 14.5l-3.5-.75" },
]

/* The flame flickers over the logs. */
const motion: IconMotion = {
  flame: swing(7, "8px 10.75px"),
  logs: settle(0.3),
}

function CampfireIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CampfireIcon }
