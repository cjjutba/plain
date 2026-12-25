import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "field", as: "body", d: "M3.1 1.5h9.8c.99 0 1.6 .61 1.6 1.6v1.8c0 .99-.61 1.6-1.6 1.6h-9.8c-.99 0-1.6-.61-1.6-1.6v-1.8c0-.99 .61-1.6 1.6-1.6Z", low: true },
  { part: "arrow", as: "line", d: "M10.1 3.5L11.4 4.75 12.7 3.5", cut: true, stone: true },
  { part: "text", as: "line", d: "M4.25 4h2.5", cut: true },
  { part: "menu", as: "body", d: "M4.35 8h7.3c.99 0 1.6 .61 1.6 1.6v3.3c0 .99-.61 1.6-1.6 1.6h-7.3c-.99 0-1.6-.61-1.6-1.6v-3.3c0-.99 .61-1.6 1.6-1.6Z", low: true },
  { part: "rows", as: "line", d: "M5.25 10.25h5.5M5.25 12.25h3.5", cut: true },
]

/* The menu drops down. */
const motion: IconMotion = {
  field: settle(0.2),
  arrow: nudge(0, 0.5),
  text: settle(0.1),
  menu: nudge(0, 0.6),
  rows: nudge(0, 0.6),
}

function DropdownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DropdownIcon }
