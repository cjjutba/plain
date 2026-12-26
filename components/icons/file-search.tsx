import { Icon, look, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true, filled: true },
  { part: "page", as: "line", d: "M6 14.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V6.25", lined: true },
  { part: "page", as: "line", d: "M8.5 1.5v2.75", lined: true },
  { part: "lens", as: "body", d: "M13 10.75a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", over: true, stone: true },
  { part: "lens", as: "line", d: "M12.3 12.8l1.7 1.7", over: true, stone: true },
]

/* The glass goes round over the page. */
const motion: IconMotion = {
  page: settle(0.3, { delay: 210 }),
  lens: look(0.9),
}

function FileSearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileSearchIcon }
