import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "mark", as: "body", d: "M8 9.25C8.22 8.8 8.63 8.53 9.08 8.53C9.8 8.53 10.34 9.11 10.34 9.88C10.34 10.96 9.51 11.86 8.32 12.62C8.22 12.69 8.11 12.72 8 12.72C7.89 12.72 7.78 12.69 7.68 12.62C6.49 11.86 5.66 10.96 5.66 9.88C5.66 9.11 6.2 8.53 6.92 8.53C7.37 8.53 7.78 8.8 8 9.25Z", cut: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* The heart on the page beats twice. */
const motion: IconMotion = {
  page: settle(0.4, { delay: 160 }),
  mark: beat("8px 10.5px"),
}

function FileHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileHeartIcon }
