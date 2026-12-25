import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M5.5 1.5c.2 1.35 1.1 2 2.5 2s2.3-.65 2.5-2c.1 1.2.5 2.1 1.1 2.75-.65 1-1.1 1.9-1.1 2.75h-5c0-.85-.45-1.75-1.1-2.75.6-.65 1-1.55 1.1-2.75Z", stone: true },
  { part: "skirt", as: "body", d: "M5.5 7h5l2.7 5.6c.3.6.1 1-.5 1.2-3 .95-6.4.95-9.4 0-.6-.2-.8-.6-.5-1.2Z", low: true },
  { part: "folds", as: "line", d: "M6.9 9.75l-.6 2.25M9.1 9.75l.6 2.25", cut: true },
]

/* The skirt sways. */
const motion: IconMotion = {
  top: settle(0.3),
  skirt: swing(6, "8px 7px"),
  folds: swing(6, "8px 7px"),
}

function DressIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DressIcon }
