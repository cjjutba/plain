import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M5.25 1.5h5.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "lines", as: "line", d: "M8 5h3M8 8h3M8 11h3", cut: true },
  { part: "dots", as: "line", d: "M6.1 5a.6 .6 0 1 1 -1.2 0a.6 .6 0 1 1 1.2 0ZM6.1 11a.6 .6 0 1 1 -1.2 0a.6 .6 0 1 1 1.2 0Z", cut: true },
  { part: "mark", as: "dot", d: "M6.6 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", cut: true, stone: true },
]

/* The answer is picked. */
const motion: IconMotion = {
  card: settle(0.2),
  lines: settle(0.2),
  dots: settle(0.2),
  mark: pop(1.4, "5.5px 8px"),
}

function QuizIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { QuizIcon }
