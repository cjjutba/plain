import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "mark", as: "line", d: "M9.51 8.74c-.22-.58-.76-.9-1.48-.9c-.86 0-1.48 .4-1.48 1.04c0 1.48 2.95 .72 2.95 2.2c0 .68-.61 1.08-1.51 1.08c-.76 0-1.33-.32-1.55-.94M8 7.05l0 .79M8 12.16l0 .79", cut: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* The amount is on it. */
const motion: IconMotion = {
  page: settle(0.4),
  mark: stretch(0.3, "8px 10px"),
}

function FileDollarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileDollarIcon }
