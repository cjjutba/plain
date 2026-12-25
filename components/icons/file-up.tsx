import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 1.75h3c.8 0 1.45.27 2 .8l2.2 2.2c.53.55.8 1.2.8 2v2.6c0 3.2-1.7 4.9-4.9 4.9h-.7c-3.2 0-4.9-1.7-4.9-4.9v-5.1c0-1.55 1-2.5 2.5-2.5Z" },
  { part: "arrow", as: "line", d: "M8 11.4V7", cut: true, stone: true },
  { part: "arrow", as: "line", d: "M5.8 8.7C6.88 8.39 7.61 7.77 8 6.7C8.39 7.77 9.12 8.39 10.2 8.7", cut: true, stone: true },
]

/* The arrow dips and lifts off the page. */
const motion: IconMotion = {
  arrow: nudge(0, -1.3),
  page: settle(0.3),
}

function FileUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileUpIcon }
