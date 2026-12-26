import { Icon, nudge, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lid", as: "body", d: "M4.75 2.75h6.5c2.1 0 3.25 1.15 3.25 3.25v1.25h-13V6c0-2.1 1.15-3.25 3.25-3.25Z", low: true, joined: true },
  { part: "box", as: "body", d: "M1.5 7.25h13v4.25c0 1.35-.65 2-2 2h-9c-1.35 0-2-.65-2-2Z", low: true, joined: true },
  { part: "line", as: "line", d: "M1.75 7.25h12.5", lined: true },
  { part: "line", as: "line", d: "M1.75 7.25h12.5", cut: true, filled: true },
  { part: "lock", as: "body", d: "M7.5 6h1c.62 0 1 .38 1 1v1.75c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-1.75c0-.62 .38-1 1-1Z", over: true, stone: true },
]

/* The lid lifts. */
const motion: IconMotion = {
  lid: tip(-7, "1.5px 7.25px"),
  line: settle(0.3),
  box: settle(0.3),
  lock: nudge(0, -0.4),
}

function TreasureChestIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TreasureChestIcon }
