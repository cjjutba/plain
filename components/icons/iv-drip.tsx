import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hook", as: "line", d: "M8 3V1.5" },
  { part: "bag", as: "body", d: "M5.75 3h4.5c.93 0 1.5 .57 1.5 1.5v2.75c0 1.71-1.04 2.75-2.75 2.75h-2c-1.7 0-2.75-1.04-2.75-2.75v-2.75c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "level", as: "line", d: "M4.5 6h7", cut: true },
  { part: "tube", as: "line", d: "M8 10v1.25" },
  { part: "drop", as: "dot", d: "M8 11.75C8.7 12.5 9.05 13 9.05 13.5C9.05 14.15 8.6 14.55 8 14.55C7.4 14.55 6.95 14.15 6.95 13.5C6.95 13 7.3 12.5 8 11.75Z", stone: true },
]

/* It drips. */
const motion: IconMotion = {
  hook: settle(0.1),
  bag: settle(0.2),
  level: nudge(0, 0.7),
  tube: settle(0.1),
  drop: nudge(0, 0.9),
}

function IvDripIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IvDripIcon }
