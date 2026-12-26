import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M4.75 1.75h7c1.2 0 1.85.65 1.85 1.85V4.5h-2.4v7.75c0 1.3-.75 2-2 2H4.75Z", low: true },
  { part: "roll", as: "body", d: "M2.4 11.5h5.1v.9c0 1.25.6 1.85 1.75 1.85h-5c-1.2 0-1.85-.65-1.85-1.85Z", over: true, stone: true },
  { part: "lines", as: "line", d: "M7 5.25h2M7 8h2", cut: true },
]

/* It rolls open. */
const resting = settle(0.4)
const motion: IconMotion = {
  page: resting,
  roll: resting,
  lines: [resting, stretch(0.7, "7px 6.6px", { delay: 60 })],
}

function ScrollIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScrollIcon }
