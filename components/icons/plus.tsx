import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plus", as: "line", d: "M3 8h10" },
  { part: "plus", as: "line", d: "M8 3v10", joined: true, stone: true },
]

/* Half a turn that runs a little past and rocks back, which leaves a plus where it was. */
const motion: IconMotion = {
  plus: turn(180),
}

function PlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlusIcon }
