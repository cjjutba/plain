import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "front", as: "line", d: "M7.5 11.75L4.2 8.45Q3.59 8 4.2 7.55L7.5 4.25", stone: true },
  { part: "back", as: "line", d: "M12.5 11.75L9.2 8.45Q8.59 8 9.2 7.55L12.5 4.25" },
]

/* Both arrows nudge to the left and spring back, the front one first and further. */
const motion: IconMotion = {
  front: nudge(-1.5, 0),
  back: nudge(-1, 0, { delay: 60 }),
}

function ChevronsLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronsLeftIcon }
