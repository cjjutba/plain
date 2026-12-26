import { Icon, wave, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "first", as: "dot", d: "M4.1 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
  { part: "second", as: "dot", d: "M9.1 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", stone: true },
  { part: "third", as: "dot", d: "M14.1 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z" },
]

/* The dots rise and sink one after another. */
const motion: IconMotion = {
  first: wave(2),
  second: wave(2, { delay: 90 }),
  third: wave(2, { delay: 230 }),
}

function MoreIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoreIcon }
