import { Icon, jiggle, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "amp", as: "body", d: "M3.5 2.25h9c1.09 0 1.75 .67 1.75 1.75v7.75c0 1.09-.66 1.75-1.75 1.75h-9c-1.08 0-1.75-.66-1.75-1.75v-7.75c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "knobs", as: "line", d: "M4.5 4.5h.1M7 4.5h.1M9.5 4.5h.1", cut: true },
  { part: "grille", as: "line", d: "M2 6.75h12", cut: true },
  { part: "cone", as: "body", d: "M9.75 10a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true, stone: true },
  { part: "feet", as: "line", d: "M4 13.5v1M12 13.5v1" },
]

/* It is turned up loud. */
const motion: IconMotion = {
  amp: jiggle(1.5, "8px 14px"),
  knobs: nudge(0.4, 0),
  grille: settle(0.2),
  cone: pop(1.2, "8px 10px"),
  feet: settle(0.1),
}

function AmplifierIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AmplifierIcon }
