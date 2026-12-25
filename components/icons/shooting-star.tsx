import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "body", d: "M5.46 6.34C5.64 5.94 5.86 5.94 6.04 6.34L6.82 8.11C6.91 8.3 7.1 8.44 7.32 8.46L9.23 8.67C9.67 8.71 9.74 8.92 9.41 9.21L7.98 10.5C7.82 10.65 7.74 10.87 7.79 11.08L8.19 12.97C8.28 13.4 8.1 13.53 7.73 13.31L6.05 12.34C5.87 12.23 5.63 12.23 5.45 12.34L3.77 13.31C3.4 13.53 3.22 13.4 3.31 12.97L3.71 11.08C3.76 10.87 3.68 10.65 3.52 10.5L2.09 9.21C1.76 8.92 1.83 8.71 2.27 8.67L4.18 8.46C4.4 8.44 4.59 8.3 4.68 8.11Z", stone: true },
  { part: "tail", as: "line", d: "M9.25 6.25L14 1.5M11 9l3.25-3.25M7 4.75L10.25 1.5" },
]

/* It falls past. */
const motion: IconMotion = {
  star: nudge(-0.8, 0.8),
  tail: nudge(-0.8, 0.8, { delay: 50 }),
}

function ShootingStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShootingStarIcon }
