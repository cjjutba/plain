import { Icon, hop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M8 1.9c4 0 6.25 1.95 6.25 5.4S12 12.7 8 12.7c-.45 0-.9 0-1.35-.07-.45-.05-.85.04-1.22.3l-1.5 1.07c-.65.45-1.4.05-1.4-.72v-1.35c0-.45-.1-.85-.28-1.25C1.9 9.9 1.75 8.7 1.75 7.3 1.75 3.85 4 1.9 8 1.9Z" },
  { part: "one", as: "dot", d: "M4 7.35a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", cut: true },
  { part: "two", as: "dot", d: "M7 7.35a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", cut: true },
  { part: "three", as: "dot", d: "M10 7.35a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", cut: true, stone: true },
]

/* The bubble rocks on its tail and the three dots hop in turn, like someone typing. */
const motion: IconMotion = {
  bubble: swing(-5, "3px 13.5px"),
  one: hop(1.5, "5px 8.3px"),
  two: hop(1.5, "8px 8.3px", { delay: 70 }),
  three: hop(1.5, "11px 8.3px", { delay: 140 }),
}

function MessageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageIcon }
