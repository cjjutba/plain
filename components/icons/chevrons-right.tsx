import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "front", as: "line", d: "M8.8 3.9C9.81 5.46 10.99 6.83 12.4 8C10.99 9.17 9.81 10.54 8.8 12.1", stone: true },
  { part: "back", as: "line", d: "M3.5 3.9C4.51 5.46 5.69 6.83 7.1 8C5.69 9.17 4.51 10.54 3.5 12.1" },
]

/* Both arrows nudge to the right and spring back, the front one first and further. */
const motion: IconMotion = {
  front: nudge(1.5, 0),
  back: nudge(1, 0, { delay: 60 }),
}

function ChevronsRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronsRightIcon }
