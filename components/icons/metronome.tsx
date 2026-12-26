import { Icon, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M5.72 2.72C5.89 1.96 6.48 1.5 7.25 1.5L8.75 1.5C9.53 1.5 10.11 1.96 10.28 2.72L12.66 13.04C12.87 13.94 12.43 14.5 11.5 14.5L4.5 14.5C3.57 14.5 3.13 13.94 3.34 13.04Z", low: true, joined: true },
  { part: "base", as: "line", d: "M3.75 11.25h8.5", cut: true, joined: true },
  { part: "arm", as: "line", d: "M8 11.25L9.4 6.2", cut: true, stone: true },
]

/* The arm swings in time. */
const motion: IconMotion = {
  arm: twist(-30, "8px 11.25px", { duration: 1050 }),
}

function MetronomeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MetronomeIcon }
