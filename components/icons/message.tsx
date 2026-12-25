import { Icon, hop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "one", as: "dot", d: "M5.8 7.25a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true },
  { part: "two", as: "dot", d: "M8.8 7.25a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true },
  { part: "three", as: "dot", d: "M11.8 7.25a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true, stone: true },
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
