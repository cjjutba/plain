import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M3.25 2.25h9.5c1.09 0 1.75 .67 1.75 1.75v7c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-7c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "rows", as: "line", d: "M1.75 5.75h12.5M1.75 9.25h12.5", cut: true },
  { part: "handles", as: "line", d: "M7 4h2M7 7.5h2M7 11h2", cut: true, stone: true },
  { part: "feet", as: "line", d: "M3.75 12.75v1.75M12.25 12.75v1.75" },
]

/* A drawer slides out. */
const motion: IconMotion = {
  body: settle(0.2),
  rows: settle(0.2),
  handles: nudge(0, 0.6),
  feet: settle(0.1),
}

function DresserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DresserIcon }
