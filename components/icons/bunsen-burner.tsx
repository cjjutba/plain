import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flame", as: "body", d: "M8 1.5C9.3 2.9 10.25 3.9 10.25 5.25C10.25 6.6 9.3 7.5 8 7.5C6.7 7.5 5.75 6.6 5.75 5.25C5.75 3.9 6.7 2.9 8 1.5Z", stone: true },
  { part: "pipe", as: "body", d: "M7.1 8.75h1.8c.37 0 .6 .23 .6 .6v3.05c0 .37-.23 .6-.6 .6h-1.8c-.37 0-.6-.23-.6-.6v-3.05c0-.37 .23-.6 .6-.6Z", low: true, joined: true },
  { part: "base", as: "line", d: "M3.5 14.5h9M9.5 11.25h3.25" },
]

/* The flame dances. */
const motion: IconMotion = {
  flame: stretchY(1.12, "8px 7.5px"),
  pipe: settle(0.1),
  base: settle(0.1),
}

function BunsenBurnerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BunsenBurnerIcon }
