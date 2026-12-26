import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rope", as: "line", d: "M4 6.5C4 16.5 12 16.5 12 6.5" },
  { part: "one", as: "body", d: "M3.9 1.5h.2c.62 0 1 .38 1 1v3c0 .62-.38 1-1 1h-.2c-.62 0-1-.38-1-1v-3c0-.62 .38-1 1-1Z", joined: true, stone: true },
  { part: "two", as: "body", d: "M11.9 1.5h.2c.62 0 1 .38 1 1v3c0 .62-.38 1-1 1h-.2c-.62 0-1-.38-1-1v-3c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* The rope swings under your feet. */
const motion: IconMotion = {
  rope: [nudge(0, -0.4), stretchY(0.75, "8px 6.5px")],
  one: nudge(0, -0.4),
  two: nudge(0, -0.4),
}

function JumpRopeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JumpRopeIcon }
