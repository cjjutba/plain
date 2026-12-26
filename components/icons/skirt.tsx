import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "skirt", as: "body", d: "M4.75 4.5h6.5l3 7.6c.2.6 0 1-.55 1.15-3.7 1-7.7 1-11.4 0-.55-.15-.75-.55-.55-1.15Z", low: true },
  { part: "folds", as: "line", d: "M6.6 7.25l-.85 3.75M9.4 7.25l.85 3.75", cut: true },
  { part: "waist", as: "body", d: "M5.2 2h5.6c.43 0 .7 .27 .7 .7v1.1c0 .43-.27 .7-.7 .7h-5.6c-.43 0-.7-.27-.7-.7v-1.1c0-.43 .27-.7 .7-.7Z", joined: true, stone: true },
]

/* It sways from the waist. */
const motion: IconMotion = {
  skirt: swing(6, "8px 4px"),
  folds: swing(6, "8px 4px"),
  waist: settle(0.3),
}

function SkirtIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SkirtIcon }
