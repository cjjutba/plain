import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "croissant", as: "body", d: "M2.2 11.9C.9 10.6 1.4 7 3.75 4.6 6.6 1.7 11 1 13.1 2.4c1 .65.75 1.9-.4 2.1-1.9.3-3.6 1.1-4.6 2.35-1.1 1.35-1.5 2.75-1.65 4.5-.1 1.2-.6 1.75-1.5 1.75-1 0-1.95-.4-2.75-1.2Z", low: true, joined: true },
  { part: "folds", as: "line", d: "M3.9 4.75l2.7 3.6M7.6 2.1l1.6 3.4M1.9 8.9l4.5 1.4", cut: true, stone: true },
]

/* It rocks on its curve. */
const motion: IconMotion = {
  croissant: swing(8, "5px 6px"),
  folds: swing(8, "5px 6px"),
}

function CroissantIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CroissantIcon }
