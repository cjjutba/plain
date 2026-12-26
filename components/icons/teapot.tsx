import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M10.95 6.5h1.2c1.5 0 2.35.75 2.35 2.1s-.85 2.15-2.35 2.15h-.65" },
  { part: "spout", as: "line", d: "M4.02 10.9C2.85 10.3 2.75 7.25 1.5 6.75" },
  { part: "pot", as: "body", d: "M7.75 5C10 5 11.5 6.5 11.5 9L11.5 11C11.5 12.9 10.5 13.75 8.75 13.75L7.75 13.75L6.75 13.75C5 13.75 4 12.9 4 11L4 9C4 6.5 5.5 5 7.75 5Z", low: true, joined: true },
  { part: "lid", as: "body", d: "M7.75 3C9.2 3 10 3.75 10.25 5.25L7.75 5.25L5.25 5.25C5.5 3.75 6.3 3 7.75 3Z", joined: true, stone: true },
  { part: "knob", as: "line", d: "M7.75 1.75h.1" },
]

/* It is tipped to pour. */
const motion: IconMotion = {
  handle: swing(-10, "7.75px 13px"),
  spout: swing(-10, "7.75px 13px"),
  pot: swing(-10, "7.75px 13px"),
  lid: swing(-10, "7.75px 13px"),
  knob: swing(-10, "7.75px 13px"),
}

function TeapotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TeapotIcon }
