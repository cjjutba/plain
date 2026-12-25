import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "front", as: "line", d: "M8.5 4.25L11.8 7.55Q12.41 8 11.8 8.45L8.5 11.75", stone: true },
  { part: "back", as: "line", d: "M3.5 4.25L6.8 7.55Q7.41 8 6.8 8.45L3.5 11.75" },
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
