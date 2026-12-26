import { Icon, hold, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "base", as: "line", d: "M2.5 14.5H13.5M2.5 11.5H8", low: true },
  { part: "arm", as: "line", d: "M9.74 6.09C12 6.9 13.5 8.6 13.5 10.7C13.5 12.3 12.6 13.6 11 14.5", low: true },
  { part: "tube", as: "line", d: "M8.89 2.27L9.17 1.52M6.91 7.73L6.57 8.66", stone: true },
  { part: "tube", as: "body", d: "M8.05 2.39L9.46 2.91C9.95 3.09 10.21 3.63 10.03 4.12L8.97 7.04C8.79 7.53 8.24 7.78 7.75 7.61L6.34 7.09C5.85 6.91 5.59 6.37 5.77 5.88L6.83 2.96C7.01 2.47 7.56 2.22 8.05 2.39Z", joined: true, stone: true },
]

/* It leans back, bends down to look, stays for a moment and comes up. The tube nods a little later. The arm turns on the point where it stands, so it never leaves the base. */
const leaning = hold({ rotate: -9 }, "11px 14.5px")
const motion: IconMotion = {
  arm: leaning,
  tube: [leaning, trail(leaning, 7, "9.5px 5.58px", 80)],
}

function MicroscopeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MicroscopeIcon }
