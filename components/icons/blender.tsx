import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "jug", as: "body", d: "M3.9 3h8.2l-1 7.25H4.9Z", low: true, joined: true },
  { part: "lid", as: "body", d: "M4.5 1.25h7c.31 0 .5 .19 .5 .5v.75c0 .31-.19 .5-.5 .5h-7c-.31 0-.5-.19-.5-.5v-.75c0-.31 .19-.5 .5-.5Z", joined: true, stone: true },
  { part: "handle", as: "line", d: "M11.9 4.5h.6c.95 0 1.4.45 1.4 1.4v.7c0 .95-.45 1.4-1.4 1.4h-1" },
  { part: "marks", as: "line", d: "M6.75 5.5h1.75M6.9 7.75h1.6", cut: true },
  { part: "base", as: "body", d: "M4.35 10.25h7.3c.37 0 .6 .23 .6 .6v2.15c0 .93-.57 1.5-1.5 1.5h-5.5c-.93 0-1.5-.57-1.5-1.5v-2.15c0-.37 .23-.6 .6-.6Z", low: true, joined: true },
  { part: "knob", as: "line", d: "M8 12.4h.1", cut: true },
]

/* It shakes as the blades spin. */
const motion: IconMotion = {
  lid: jiggle(3, "8px 10px"),
  jug: jiggle(3, "8px 10px"),
  handle: jiggle(3, "8px 10px"),
  marks: jiggle(3, "8px 10px"),
  base: settle(0.2),
  knob: settle(0.2),
}

function BlenderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BlenderIcon }
