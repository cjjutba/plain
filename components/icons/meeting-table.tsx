import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "table", as: "body", d: "M6.5 5h3c1.09 0 1.75 .67 1.75 1.75v2.5c0 1.09-.66 1.75-1.75 1.75h-3c-1.08 0-1.75-.66-1.75-1.75v-2.5c0-1.08 .67-1.75 1.75-1.75Z", stone: true },
  { part: "chairs", as: "dot", d: "M7.1 2.4a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
  { part: "chairs", as: "dot", d: "M11.1 2.4a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
  { part: "chairs", as: "dot", d: "M7.1 13.6a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
  { part: "chairs", as: "dot", d: "M11.1 13.6a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
  { part: "chairs", as: "dot", d: "M3.3 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
  { part: "chairs", as: "dot", d: "M14.9 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
]

/* Everyone pulls up a chair. */
const motion: IconMotion = {
  table: settle(0.2),
  chairs: pop(0.94),
}

function MeetingTableIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MeetingTableIcon }
