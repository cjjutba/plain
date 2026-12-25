import { Icon, draw, scribble, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pencil", as: "body", d: "M10 2.6c.95-.95 2.2-.95 3.05-.1.85.85.85 2.1-.1 3.05l-6.2 6.2c-.5.5-1.05.8-1.75.9l-1.55.25c-.7.1-1.2-.4-1.1-1.1l.25-1.55c.1-.7.4-1.25.9-1.75Z" },
  { part: "nib", as: "line", d: "M8.9 4.2l2.9 2.9", cut: true },
  { part: "line", as: "line", d: "M9.75 13.75h4", stone: true },
]

/* The pencil scribbles and the line is written under it again. */
const motion: IconMotion = {
  pencil: scribble(),
  nib: scribble(),
  line: draw(5, { delay: 160 }),
}

function PencilIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PencilIcon }
