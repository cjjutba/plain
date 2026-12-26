import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "shackle", as: "line", d: "M6.75 9.4v-.65a1.25 1.25 0 0 1 2.5 0v.65", cut: true },
  { part: "mark", as: "body", d: "M6.65 9.4h2.7c.56 0 .9 .34 .9 .9v1.3c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.3c0-.56 .34-.9 .9-.9Z", cut: true, joined: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* The lock on the page snaps shut. */
const motion: IconMotion = {
  page: settle(0.4, { delay: 210 }),
  mark: settle(0.5, { delay: 90 }),
  shackle: [settle(0.5, { delay: 90 }), stretchY(0.75, "8px 9.4px", { delay: 90 })],
}

function FileLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileLockIcon }
