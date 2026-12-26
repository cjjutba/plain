import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M6.5 1.25h3c1.4 0 2.25 .86 2.25 2.25v1.5c0 1.4-.85 2.25-2.25 2.25h-3c-1.39 0-2.25-.85-2.25-2.25v-1.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "seat", as: "body", d: "M4.1 8.25h7.8c.68 0 1.1 .42 1.1 1.1v.05c0 .68-.42 1.1-1.1 1.1h-7.8c-.68 0-1.1-.42-1.1-1.1v-.05c0-.68 .42-1.1 1.1-1.1Z", joined: true, stone: true },
  { part: "arms", as: "line", d: "M2 6.25v1.5M14 6.25v1.5" },
  { part: "foot", as: "line", d: "M8 10.5v2.25M8 12.75l-3.5 1.75M8 12.75l3.5 1.75" },
]

/* It turns on its foot. */
const motion: IconMotion = {
  back: stretch(0.82),
  seat: stretch(0.9),
  arms: stretch(0.82),
  foot: settle(0.2),
}

function OfficeChairIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OfficeChairIcon }
