import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "book", as: "body", d: "M6 1.5h5c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-5c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "title", as: "line", d: "M7.5 5.25h3M7.5 7.75h1.5", cut: true },
  { part: "rings", as: "line", d: "M2 5h2.75M2 11h2.75", over: true, stone: true },
]

/* The book shuts and its rings tap. */
const motion: IconMotion = {
  book: stretch(0.92, "3.5px 8px"),
  title: stretch(0.6, "7.5px 6px", { delay: 80 }),
  rings: nudge(-0.6, 0),
}

function NotebookIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NotebookIcon }
