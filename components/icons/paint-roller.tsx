import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "roller", as: "body", d: "M3 1.75h7.5c.93 0 1.5 .57 1.5 1.5v1c0 .93-.57 1.5-1.5 1.5h-7.5c-.93 0-1.5-.57-1.5-1.5v-1c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "arm", as: "line", d: "M12.25 3.75h1c.85 0 1.25.4 1.25 1.25V6.5c0 .85-.4 1.25-1.25 1.25H9.5c-.85 0-1.25.4-1.25 1.25v.5" },
  { part: "handle", as: "body", d: "M8 9.75h.5c.62 0 1 .38 1 1v2.75c0 .62-.38 1-1 1h-.5c-.62 0-1-.38-1-1v-2.75c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* It rolls up and down. */
const motion: IconMotion = {
  roller: nudge(0, -1),
  arm: nudge(0, -1),
  handle: nudge(0, -1),
}

function PaintRollerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaintRollerIcon }
