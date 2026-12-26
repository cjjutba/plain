import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M8 1.5c2.35 0 3.5 1.15 3.5 3.5l-7 0c0-2.35 1.15-3.5 3.5-3.5Z", joined: true, stone: true },
  { part: "holes", as: "line", d: "M7 3.4l.1 0M9 3.4l.1 0", cut: true },
  { part: "shaker", as: "body", d: "M4.75 5l6.5 0l.75 7.4c.1 1.4-.55 2.1-2 2.1l-4 0c-1.45 0-2.1-.7-2-2.1Z", low: true },
  { part: "letter", as: "line", d: "M6.75 11.25l2.5 0", cut: true },
]

/* It is shaken over the plate. */
const motion: IconMotion = {
  cap: jiggle(9, "8px 14px"),
  holes: jiggle(9, "8px 14px"),
  shaker: jiggle(9, "8px 14px"),
  letter: jiggle(9, "8px 14px"),
}

function SaltIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SaltIcon }
