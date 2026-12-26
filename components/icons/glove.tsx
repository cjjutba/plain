import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glove", as: "body", d: "M8.4 1.5c2.35 0 3.85 1.6 3.85 4.25v5H4.9L2.2 7.9c-.75-.8-.7-1.75.05-2.35.75-.55 1.5-.4 2.2.3l.3.3v-.4C4.75 3.1 6.1 1.5 8.4 1.5Z", low: true },
  { part: "cuff", as: "body", d: "M5.5 10.75h6.25c.62 0 1 .38 1 1v1.75c0 .62-.38 1-1 1h-6.25c-.62 0-1-.38-1-1v-1.75c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* It waves. */
const waving = swing(7, "8.6px 14px")
const motion: IconMotion = {
  glove: waving,
  cuff: waving,
}

function GloveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GloveIcon }
