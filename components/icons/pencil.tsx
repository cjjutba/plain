import { Icon, draw, scribble, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pencil", as: "body", d: "M10.4 2.4c.75-.75 1.95-.75 2.7 0l.5.5c.75.75.75 1.95 0 2.7L6.3 12.9c-.35.35-.75.55-1.2.65l-2.35.5c-.55.1-.95-.3-.85-.85l.55-2.3c.1-.45.3-.85.65-1.2Z", joined: true },
  { part: "nib", as: "line", d: "M8.6 4.2l3.2 3.2", cut: true },
  { part: "line", as: "line", d: "M10 14h4.5", low: true, stone: true },
]

/* The pencil scribbles and the line is written under it again. */
const motion: IconMotion = {
  pencil: scribble(),
  nib: scribble(),
  line: draw({ delay: 160 }),
}

function PencilIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PencilIcon }
