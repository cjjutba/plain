import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hook", as: "line", d: "M6.25 3.6A1.8 1.8 0 1 1 8.9 5.2c-.6.35-.9.75-.9 1.4", stone: true },
  { part: "hanger", as: "body", d: "M7.2 6.95c.55-.4 1.05-.4 1.6 0l5.25 3.75c1.05.75.65 2.3-.65 2.3H2.6c-1.3 0-1.7-1.55-.65-2.3Z", low: true, joined: true },
]

/* It swings on the rail. */
const motion: IconMotion = {
  hook: swing(9, "8px 1.75px"),
  hanger: swing(9, "8px 1.75px"),
}

function HangerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HangerIcon }
