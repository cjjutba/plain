import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "collar", as: "line", d: "M5.5 7.25h5" },
  { part: "body", as: "body", d: "M6.75 7.25h2.5c.1 2 .7 3.25 2.1 4.5h-6.7c1.4-1.25 2-2.5 2.1-4.5Z", low: true, joined: true },
  { part: "head", as: "body", d: "M10.75 4.25a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", joined: true, stone: true },
  { part: "base", as: "body", d: "M4.15 11.75h7.7c.56 0 .9 .34 .9 .9v.95c0 .56-.34 .9-.9 .9h-7.7c-.56 0-.9-.34-.9-.9v-.95c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
]

/* It steps forward. */
const motion: IconMotion = {
  head: hop(1, "8px 14.5px"),
  collar: hop(1, "8px 14.5px"),
  body: hop(1, "8px 14.5px"),
  base: hop(1, "8px 14.5px"),
}

function ChessPawnIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChessPawnIcon }
