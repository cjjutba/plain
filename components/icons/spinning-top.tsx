import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 1.25v2.5", stone: true },
  { part: "top", as: "body", d: "M8 3.75L12.5 3.75C14 3.75 14.75 4.9 14 6.25C12.75 8.6 9.9 11.9 8.7 13.9C8.5 14.3 8.3 14.5 8 14.5C7.7 14.5 7.5 14.3 7.3 13.9C6.1 11.9 3.25 8.6 2 6.25C1.25 4.9 2 3.75 3.5 3.75L8 3.75Z", low: true, joined: true },
  { part: "band", as: "line", d: "M2.75 7.25h10.5", cut: true },
]

/* It spins. */
const motion: IconMotion = {
  stem: swing(8, "8px 14.5px"),
  top: swing(8, "8px 14.5px"),
  band: swing(8, "8px 14.5px"),
}

function SpinningTopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpinningTopIcon }
