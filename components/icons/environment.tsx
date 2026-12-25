import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "body", d: "M3.1 2h9.8c.99 0 1.6 .61 1.6 1.6v1.8c0 .99-.61 1.6-1.6 1.6h-9.8c-.99 0-1.6-.61-1.6-1.6v-1.8c0-.99 .61-1.6 1.6-1.6Z", low: true },
  { part: "rows", as: "body", d: "M3.1 9h9.8c.99 0 1.6 .61 1.6 1.6v1.8c0 .99-.61 1.6-1.6 1.6h-9.8c-.99 0-1.6-.61-1.6-1.6v-1.8c0-.99 .61-1.6 1.6-1.6Z", low: true },
  { part: "keys", as: "line", d: "M4.25 4.5h1.5M4.25 11.5h1.5", cut: true, stone: true },
  { part: "values", as: "line", d: "M8.25 4.5h3.5M8.25 11.5h2", cut: true },
]

/* The value is set. */
const motion: IconMotion = {
  rows: settle(0.2),
  keys: nudge(0.5, 0),
  values: settle(0.4),
}

function EnvironmentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EnvironmentIcon }
