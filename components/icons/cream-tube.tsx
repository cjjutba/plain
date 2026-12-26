import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "seal", as: "line", d: "M3.5 1.75h9" },
  { part: "tube", as: "body", d: "M4 1.75h8l-.9 7.75c-.05.35-.25.5-.6.5h-5c-.35 0-.55-.15-.6-.5Z", low: true, joined: true },
  { part: "band", as: "line", d: "M5.75 5.25h4.5", cut: true },
  { part: "cap", as: "body", d: "M6.25 10.25h3.5c.62 0 1 .38 1 1v2.25c0 .62-.38 1-1 1h-3.5c-.62 0-1-.38-1-1v-2.25c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* It is squeezed. */
const motion: IconMotion = {
  seal: stretch(0.92),
  tube: stretch(0.92),
  band: stretch(0.92),
  cap: nudge(0, 0.6),
}

function CreamTubeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CreamTubeIcon }
