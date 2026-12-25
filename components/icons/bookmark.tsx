import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ribbon", as: "body", d: "M6 1.75h4c1.9 0 3 1.1 3 3v8.1c0 1.25-1 1.75-2 .95l-1.75-1.4c-.85-.65-1.65-.65-2.5 0L5 13.8c-1 .8-2 .3-2-.95v-8.1c0-1.9 1.1-3 3-3Z" },
  { part: "stone", as: "dot", d: "M6.45 6.4a1.55 1.55 0 1 0 3.11 0a1.55 1.55 0 1 0 -3.1 0Z", cut: true, stone: true },
]

/* It lifts, drops into place and gives a little as it lands. */
const motion: IconMotion = {
  ribbon: hop(1.5, "8px 14px"),
  stone: hop(2, "8px 14px"),
}

function BookmarkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookmarkIcon }
