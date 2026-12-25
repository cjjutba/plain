import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M10.5 5.75a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z" },
  { part: "band", as: "line", d: "M3.75 7V5.75a4.25 4.25 0 0 1 8.5 0V7", stone: true },
  { part: "body", as: "body", d: "M8 10.25C11.5 10.25 13.5 11.4 13.5 13.35C13.5 14.1 13.05 14.5 12.25 14.5L8 14.5L3.75 14.5C2.95 14.5 2.5 14.1 2.5 13.35C2.5 11.4 4.5 10.25 8 10.25Z", low: true },
]

/* Ready to help. */
const motion: IconMotion = {
  head: hop(0.7, "8px 8.25px"),
  band: hop(0.7, "8px 8.25px"),
  body: settle(0.4, { delay: 80 }),
}

function SupportAgentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SupportAgentIcon }
