import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M2.75 8h10.5v3.1c0 .75-.35 1.25-1 1.55L9.1 14.2c-.75.35-1.45.35-2.2 0l-3.15-1.55c-.65-.3-1-.8-1-1.55Z", low: true },
  { part: "box", as: "line", d: "M8 8v6.25", cut: true, through: true },
  { part: "left", as: "body", d: "M8 4.75L2.9 7.35c-.4.2-.85.1-1.1-.3L1 5.6l5-2.55c.45-.25.9-.1 1.15.3Z", over: true, stone: true },
  { part: "right", as: "body", d: "M8 4.75l5.1 2.6c.4.2.85.1 1.1-.3L15 5.6l-5-2.55c-.45-.25-.9-.1-1.15.3Z", over: true, stone: true },
]

/* The flaps open wide and fall back. */
const motion: IconMotion = {
  box: settle(0.4, { delay: 120 }),
  left: twist(-14, "8px 4.75px"),
  right: twist(14, "8px 4.75px"),
}

function PackageOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PackageOpenIcon }
