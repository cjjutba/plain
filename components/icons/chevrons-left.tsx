import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "front", as: "line", d: "M7.2 12.1C6.19 10.54 5.01 9.17 3.6 8C5.01 6.83 6.19 5.46 7.2 3.9", stone: true },
  { part: "back", as: "line", d: "M12.5 12.1C11.49 10.54 10.31 9.17 8.9 8C10.31 6.83 11.49 5.46 12.5 3.9" },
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
