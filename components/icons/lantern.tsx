import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M4.75 4.8C4.75 2.6 6 1.5 8 1.5s3.25 1.1 3.25 3.3" },
  { part: "cap", as: "body", d: "M4.8 4.75h6.4c.5 0 .8 .3 .8 .8v.4c0 .5-.3 .8-.8 .8h-6.4c-.5 0-.8-.3-.8-.8v-.4c0-.5 .3-.8 .8-.8Z", low: true, joined: true },
  { part: "glass", as: "body", d: "M4.75 6.75h6.5v5h-6.5Z", low: true, joined: true },
  { part: "light", as: "line", d: "M8 8.5v1.5", cut: true, stone: true },
  { part: "base", as: "body", d: "M4.65 11.75h6.7c.56 0 .9 .34 .9 .9v.95c0 .56-.34 .9-.9 .9h-6.7c-.56 0-.9-.34-.9-.9v-.95c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
]

/* It swings and glows. */
const motion: IconMotion = {
  handle: swing(7, "8px 1.5px"),
  cap: swing(7, "8px 1.5px"),
  glass: swing(7, "8px 1.5px"),
  light: swing(7, "8px 1.5px"),
  base: swing(7, "8px 1.5px"),
}

function LanternIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LanternIcon }
