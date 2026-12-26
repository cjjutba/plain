import { Icon, jiggle, stretch, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tip", as: "body", d: "M7 1.5h2c.47 0 .75 .29 .75 .75v.75c0 .47-.29 .75-.75 .75h-2c-.46 0-.75-.29-.75-.75v-.75c0-.46 .29-.75 .75-.75Z", joined: true, stone: true },
  { part: "cell", as: "body", d: "M6 3.75h4c1.24 0 2 .76 2 2v6.75c0 1.24-.76 2-2 2h-4c-1.24 0-2-.76-2-2v-6.75c0-1.24 .76-2 2-2Z", low: true },
  { part: "plus", as: "line", d: "M8 5.5v3M6.5 7h3", cut: true },
  { part: "minus", as: "line", d: "M6.5 11.5h3", cut: true },
]

/* It rolls a little. */
const motion: IconMotion = {
  tip: jiggle(6),
  cell: jiggle(6),
  plus: turn(90, "8px 7px"),
  minus: stretch(0.5, "8px 11.5px"),
}

function BatteryCellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatteryCellIcon }
