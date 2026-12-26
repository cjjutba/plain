import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M5.9 1.5h4.2c.56 0 .9 .34 .9 .9v.7c0 .56-.34 .9-.9 .9h-4.2c-.56 0-.9-.34-.9-.9v-.7c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "vial", as: "body", d: "M6 4h4v1c0 .6.2 1 .7 1.4.85.7 1.3 1.4 1.3 2.6v2.75c0 1.85-.9 2.75-2.75 2.75h-2.5C4.9 14.5 4 13.6 4 11.75V9c0-1.2.45-1.9 1.3-2.6.5-.4.7-.8.7-1.4Z", low: true },
  { part: "mark", as: "line", d: "M8 8.75v3M6.5 10.25h3", cut: true },
]

/* The cap tips open and snaps shut. */
const motion: IconMotion = {
  cap: tip(-13, "5px 4px"),
  vial: settle(0.4, { delay: 430 }),
  mark: settle(0.4, { delay: 430 }),
}

function VaccineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VaccineIcon }
