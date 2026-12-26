import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pole", as: "line", d: "M3.5 1.5v13", low: true, stone: true },
  { part: "cloth", as: "body", d: "M3.5 2.9c1.6-.9 3.2-.85 4.8-.1 1.35.65 2.5.7 3.6.3.85-.3 1.6.2 1.6 1.1v4.2c0 .65-.3 1.1-.95 1.35-1.6.6-3.05.45-4.65-.25-1.5-.65-2.9-.65-4.4 0Z" },
]

/* The cloth waves from the pole and dies down. */
const motion: IconMotion = {
  cloth: swing(-9, "3px 6px"),
  pole: settle(0.3, { delay: 340 }),
}

function FlagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlagIcon }
