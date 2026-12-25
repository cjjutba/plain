import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M5.9 1.5h4.2c.56 0 .9 .34 .9 .9v.7c0 .56-.34 .9-.9 .9h-4.2c-.56 0-.9-.34-.9-.9v-.7c0-.56 .34-.9 .9-.9Z", stone: true },
  { part: "vial", as: "body", d: "M6 4h4v1c0 .6.2 1 .7 1.4.85.7 1.3 1.4 1.3 2.6v2.75c0 1.85-.9 2.75-2.75 2.75h-2.5C4.9 14.5 4 13.6 4 11.75V9c0-1.2.45-1.9 1.3-2.6.5-.4.7-.8.7-1.4Z", low: true },
  { part: "mark", as: "line", d: "M8 8.75v3M6.5 10.25h3", cut: true },
]

/* The vial tilts. */
const motion: IconMotion = {
  cap: hop(0.8, "8px 4px"),
  vial: settle(0.3),
  mark: settle(0.3),
}

function VaccineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VaccineIcon }
