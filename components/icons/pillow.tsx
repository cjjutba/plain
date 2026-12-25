import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pillow", as: "body", d: "M2.2 3.6c.5-.7 1.2-.75 2-.45 2.45.8 5.15.8 7.6 0 .8-.3 1.5-.25 2 .45.45.6.4 1.25.1 2-.6 1.6-.6 3.2 0 4.8.3.75.35 1.4-.1 2-.5.7-1.2.75-2 .45-2.45-.8-5.15-.8-7.6 0-.8.3-1.5.25-2-.45-.45-.6-.4-1.25-.1-2 .6-1.6.6-3.2 0-4.8-.3-.75-.35-1.4.1-2Z", low: true },
  { part: "folds", as: "line", d: "M4.75 5.75l1.1.9M11.25 10.25l-1.1-.9", cut: true, stone: true },
]

/* It is plumped up. */
const motion: IconMotion = {
  pillow: stretchY(0.86, "8px 13px"),
  folds: stretchY(0.86, "8px 13px"),
}

function PillowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PillowIcon }
