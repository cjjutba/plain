import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "mark", as: "body", d: "M8 6.91C8.14 6.91 8.28 6.93 8.41 6.98L9.89 7.53C10.3 7.69 10.53 7.99 10.53 8.43L10.53 9.67C10.53 11.19 9.75 12.2 8.41 12.8C8.28 12.87 8.14 12.89 8 12.89C7.86 12.89 7.72 12.87 7.59 12.8C6.25 12.2 5.47 11.19 5.47 9.67L5.47 8.43C5.47 7.99 5.7 7.69 6.11 7.53L7.59 6.98C7.72 6.93 7.86 6.91 8 6.91Z", cut: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* The paper is covered. */
const motion: IconMotion = {
  page: settle(0.4),
  mark: beat("8px 10px"),
}

function FileShieldIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileShieldIcon }
