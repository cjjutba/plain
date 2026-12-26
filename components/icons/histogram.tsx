import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sides", as: "body", d: "M1.5 9.5h2.75v5H2.5c-.65 0-1-.35-1-1ZM4.25 5.5h2.5v9h-2.5ZM9.25 4h2.5v10.5h-2.5ZM11.75 10h2.75v3.5c0 .65-.35 1-1 1h-1.75Z", low: true },
  { part: "mark", as: "body", d: "M6.75 2.5c0-.65.35-1 1-1h.5c.65 0 1 .35 1 1v12h-2.5Z", joined: true, stone: true },
]

/* The bars grow. */
const motion: IconMotion = {
  sides: stretchY(0.7, "8px 14.5px"),
  mark: stretchY(0.7, "8px 14.5px", { delay: 60 }),
}

function HistogramIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HistogramIcon }
