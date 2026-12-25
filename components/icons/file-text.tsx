import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 1.75h3c.8 0 1.45.27 2 .8l2.2 2.2c.53.55.8 1.2.8 2v2.6c0 3.2-1.7 4.9-4.9 4.9h-.7c-3.2 0-4.9-1.7-4.9-4.9v-5.1c0-1.55 1-2.5 2.5-2.5Z" },
  { part: "one", as: "line", d: "M5.6 7.5h4.8", cut: true },
  { part: "two", as: "line", d: "M5.6 10.5h2.4", cut: true, stone: true },
]

/* The words are written in again. */
const motion: IconMotion = {
  one: draw(6),
  two: draw(4, { delay: 120 }),
  page: settle(0.3),
}

function FileTextIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileTextIcon }
