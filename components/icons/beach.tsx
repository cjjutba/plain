import { Icon, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "parasol", as: "body", d: "M3.04 9.85C1.69 6.51 3.2 3.31 6.35 2.04s6.46-.02 7.81 3.32Z", low: true, joined: true },
  { part: "ribs", as: "line", d: "M6.45 2.27C5.58 4.4 5.51 6.37 6.28 8.27M6.45 2.27c2.1 .93 3.52 2.3 4.29 4.2", cut: true },
  { part: "pole", as: "line", d: "M8.6 7.6l2.25 5.56" },
  { part: "sand", as: "line", d: "M1.5 14.5h13", stone: true },
]

/* The parasol sways in the wind. */
const motion: IconMotion = {
  parasol: swing(5, "9px 14px"),
  ribs: swing(5, "9px 14px"),
  pole: swing(5, "9px 14px"),
  sand: stretch(0.8, "8px 14.5px"),
}

function BeachIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BeachIcon }
