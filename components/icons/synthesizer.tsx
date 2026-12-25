import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M3 3.25h10c1.09 0 1.75 .67 1.75 1.75v6c0 1.09-.66 1.75-1.75 1.75h-10c-1.08 0-1.75-.66-1.75-1.75v-6c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "line", as: "line", d: "M1.5 7.25h13", cut: true },
  { part: "knobs", as: "line", d: "M4 5.25h.1M6.5 5.25h.1M9.5 5.25h2.25", cut: true, stone: true },
  { part: "keys", as: "line", d: "M4.75 7.5v2.25M8 7.5v2.25M11.25 7.5v2.25", cut: true },
]

/* A key is played. */
const motion: IconMotion = {
  body: settle(0.2),
  line: settle(0.2),
  knobs: nudge(0.5, 0),
  keys: nudge(0, 0.6),
}

function SynthesizerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SynthesizerIcon }
