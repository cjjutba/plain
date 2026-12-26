import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bottle", as: "body", d: "M4.5 4.5h7V12c0 1.65-.85 2.5-2.5 2.5H7c-1.65 0-2.5-.85-2.5-2.5Z", low: true, joined: true },
  { part: "label", as: "line", d: "M4.75 7.5h4.5v4h-4.5", cut: true },
  { part: "cap", as: "body", d: "M4.5 1.5h7c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* The cap tips open and snaps shut. */
const motion: IconMotion = {
  cap: tip(-10, "3.5px 4.5px"),
  bottle: settle(0.4, { delay: 430 }),
  label: settle(0.4, { delay: 430 }),
}

function PillBottleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PillBottleIcon }
