import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glove", as: "body", d: "M7 1.5h2.75c2.75 0 4.25 1.4 4.25 4 0 2.4-1.5 3.6-1.75 6H5C4.75 9.6 2.5 8.75 2.5 6.6c0-1.2.75-1.85 1.9-1.85.1-2.1 1-3.25 2.6-3.25Z", low: true, joined: true },
  { part: "thumb", as: "line", d: "M4.5 4.75v.75c0 1 .5 1.5 1.5 1.5h2.75", cut: true },
  { part: "cuff", as: "body", d: "M5.5 11.5h6.25c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-6.25c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* It throws a punch. */
const motion: IconMotion = {
  glove: nudge(-1, -0.4),
  thumb: nudge(-1, -0.4),
  cuff: nudge(-1, -0.4),
}

function BoxingGloveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoxingGloveIcon }
