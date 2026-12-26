import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strip", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "left", as: "line", d: "M4.75 2.5v11", cut: true, joined: true },
  { part: "right", as: "line", d: "M11.25 2.5v11", cut: true, joined: true },
  { part: "holes", as: "line", d: "M1.5 6.15h3.25M1.5 9.85h3.25M11.25 6.15h3.25M11.25 9.85h3.25", cut: true, stone: true },
]

/* The strip runs one frame on. */
const motion: IconMotion = {
  strip: settle(0.3),
  left: settle(0.3),
  right: settle(0.3),
  holes: nudge(0, 1.1),
}

function FilmIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FilmIcon }
