import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ribbon", as: "body", d: "M6.25 1.5h3.5c1.85 0 2.75.9 2.75 2.75v9.2c0 .95-.9 1.4-1.7.85l-1.95-1.4c-.55-.4-1.15-.4-1.7 0l-1.95 1.4c-.8.55-1.7.1-1.7-.85v-9.2c0-1.85.9-2.75 2.75-2.75Z" },
  { part: "stone", as: "line", d: "M6.5 5.5h3", cut: true, stone: true },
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
