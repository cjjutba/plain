import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pan", as: "body", d: "M9.65 12.73a4.51 4.51 0 1 1 -6.38-6.38a4.51 4.51 0 1 1 6.38 6.38Z", low: true },
  { part: "inside", as: "body", d: "M8.2 11.29a2.47 2.47 0 1 1 -3.49-3.49a2.47 2.47 0 1 1 3.49 3.49Z", cut: true, lined: true },
  { part: "handle", as: "body", d: "M13.34 2.66l0 0c.42 .42 .42 .93 0 1.34l-2.35 2.35c-.42 .42-.93 .42-1.34 0l0 0c-.42-.42-.42-.93 0-1.34l2.35-2.35c.42-.42 .93-.42 1.34 0Z", joined: true, stone: true },
]

/* It is tossed. */
const motion: IconMotion = {
  pan: swing(-9, "13.5px 2.5px"),
  inside: swing(-9, "13.5px 2.5px"),
  handle: swing(-9, "13.5px 2.5px"),
}

function FryingPanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FryingPanIcon }
