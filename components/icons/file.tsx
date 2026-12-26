import { Icon, act, hold, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fold", as: "line", d: "M8.5 1.9V4.5c0 1.35.65 2 2 2H13.1", lined: true, stone: true },
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true, joined: true },
  { part: "curl", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true, stone: true },
]

/* The page is picked up on a curve and laid down again. Its corner curls a moment later, and both ends of the fold slide along the edges. */
const lifting = [act({ y: -1.1 }), hold({ rotate: -6 }, "8px 14.5px", { duration: 900 })]
const motion: IconMotion = {
  page: lifting,
  fold: [...lifting, act({ scaleX: 0.18, scaleY: 0.18 }, "13.5px 1.5px", { delay: 90 })],
  curl: [...lifting, act({ scaleX: 0.05, scaleY: 0.05 }, "11.6px 3.4px", { delay: 90 })],
}

function FileIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileIcon }
