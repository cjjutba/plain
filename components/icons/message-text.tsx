import { Icon, draw, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M8 1.9c4 0 6.25 1.95 6.25 5.4S12 12.7 8 12.7c-.45 0-.9 0-1.35-.07-.45-.05-.85.04-1.22.3l-1.5 1.07c-.65.45-1.4.05-1.4-.72v-1.35c0-.45-.1-.85-.28-1.25C1.9 9.9 1.75 8.7 1.75 7.3 1.75 3.85 4 1.9 8 1.9Z" },
  { part: "one", as: "line", d: "M5 5.75h6", cut: true },
  { part: "two", as: "line", d: "M5 8.9h3.25", cut: true, stone: true },
]

/* The bubble rocks on its tail as the words are written in again. */
const motion: IconMotion = {
  bubble: swing(-5, "3px 13.5px"),
  one: draw(7),
  two: draw(4, { delay: 120 }),
}

function MessageTextIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageTextIcon }
