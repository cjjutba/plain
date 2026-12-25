import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "body", d: "M2.9 1.5h10.2c.87 0 1.4 .53 1.4 1.4v1.2c0 .87-.53 1.4-1.4 1.4h-10.2c-.87 0-1.4-.53-1.4-1.4v-1.2c0-.87 .53-1.4 1.4-1.4Z", low: true },
  { part: "open", as: "body", d: "M3.25 7h9.5c1.09 0 1.75 .67 1.75 1.75v4c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-4c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "arrow", as: "line", d: "M10.35 3l1.1 1 1.1-1M10.35 9.9l1.1-1 1.1 1", cut: true, stone: true },
  { part: "text", as: "line", d: "M4 3.5h3.5M4 9.5h3.5M4 12h7", cut: true },
]

/* A row opens. */
const motion: IconMotion = {
  rows: settle(0.2),
  open: nudge(0, 0.5),
  arrow: nudge(0, 0.5),
  text: settle(0.2),
}

function CollapsibleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CollapsibleIcon }
