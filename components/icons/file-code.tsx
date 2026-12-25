import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 1.75h3c.8 0 1.45.27 2 .8l2.2 2.2c.53.55.8 1.2.8 2v2.6c0 3.2-1.7 4.9-4.9 4.9h-.7c-3.2 0-4.9-1.7-4.9-4.9v-5.1c0-1.55 1-2.5 2.5-2.5Z" },
  { part: "left", as: "line", d: "M7 10.65C6.6 9.87 6.06 9.24 5.35 8.75C6.06 8.26 6.6 7.63 7 6.85", cut: true },
  { part: "right", as: "line", d: "M9 6.85C9.4 7.63 9.94 8.26 10.65 8.75C9.94 9.24 9.4 9.87 9 10.65", cut: true, stone: true },
]

/* The brackets spring apart on the page. */
const motion: IconMotion = {
  left: nudge(-0.7, 0),
  right: nudge(0.7, 0),
  page: settle(0.3, { delay: 160 }),
}

function FileCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileCodeIcon }
