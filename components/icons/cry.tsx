import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M4.75 6.75c.3.4.65.6 1.1.6s.8-.2 1.1-.6M9.05 6.75c.3.4.65.6 1.1.6s.8-.2 1.1-.6", cut: true },
  { part: "mouth", as: "line", d: "M6 11.6c.5-.75 1.15-1.1 2-1.1s1.5.35 2 1.1", cut: true },
  { part: "tear", as: "dot", d: "M11.1 8.6c.65.8 1 1.35 1 1.85a1 1 0 0 1-2 0c0-.5.35-1.05 1-1.85Z", cut: true, stone: true },
]

/* A tear falls. */
const motion: IconMotion = {
  face: jiggle(6),
  eyes: jiggle(6),
  mouth: jiggle(6),
  tear: nudge(0, 1.2),
}

function CryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CryIcon }
