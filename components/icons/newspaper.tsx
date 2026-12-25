import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "side", as: "body", d: "M12 6h1.25c.85 0 1.25.4 1.25 1.25v4.5c0 1.1-.65 1.75-1.5 1.75H11Z", low: true },
  { part: "page", as: "body", d: "M3.25 2.5h7.25c1.15 0 1.75.6 1.75 1.75v7.5c0 .75.2 1.35.75 1.75H4c-1.65 0-2.5-.85-2.5-2.5V4.25c0-1.15.6-1.75 1.75-1.75Z", over: true, low: true },
  { part: "mark", as: "body", d: "M4.7 5h1.35c.43 0 .7 .27 .7 .7v1.35c0 .43-.27 .7-.7 .7h-1.35c-.43 0-.7-.27-.7-.7v-1.35c0-.43 .27-.7 .7-.7Z", cut: true, stone: true },
  { part: "lines", as: "line", d: "M8.75 5.25h1M8.75 7.5h1M4.25 10.5h5.5", cut: true },
]

/* The page is turned. */
const motion: IconMotion = {
  side: settle(0.2),
  page: settle(0.3),
  mark: pop(1.1, "5.4px 6.4px"),
  lines: settle(0.3),
}

function NewspaperIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NewspaperIcon }
