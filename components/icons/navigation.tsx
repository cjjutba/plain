import { Icon, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "body", d: "M7.59 2.11C7.84 1.55 8.16 1.55 8.41 2.11L13.2 12.75C13.63 13.71 13.31 14.03 12.35 13.59L8.91 12.02C8.35 11.76 7.65 11.76 7.09 12.02L3.65 13.59C2.69 14.03 2.37 13.71 2.8 12.75Z", stone: true },
]

/* It turns until it points the way. */
const motion: IconMotion = {
  arrow: twist(-35),
}

function NavigationIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NavigationIcon }
