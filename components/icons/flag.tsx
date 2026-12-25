import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pole", as: "line", d: "M3 1.75v12.5", stone: true },
  { part: "cloth", as: "body", d: "M3 3.1c1.75-1.2 3.5-1.2 5.25-.3 1.4.7 2.6.8 3.85.35.9-.3 1.65.2 1.65 1.15v4.1c0 .75-.35 1.25-1.05 1.5-1.6.55-3.05.45-4.7-.4C6.3 8.65 4.6 8.7 3 9.75Z" },
]

/* The cloth waves from the pole and dies down. */
const motion: IconMotion = {
  cloth: swing(-9, "3px 6px"),
}

function FlagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlagIcon }
