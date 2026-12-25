import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "nut", as: "body", d: "M12.16 2.68C13.73 3.91 13.82 5.82 12.72 7.24C11.79 8.42 10.7 8.2 10.02 9.07C9.28 10.02 10.22 11.25 9.05 12.75C7.75 14.41 5.58 14.67 3.84 13.32C2.11 11.96 1.84 9.79 3.14 8.13C4.31 6.64 5.73 7.25 6.47 6.3C7.15 5.43 6.67 4.42 7.59 3.24C8.7 1.82 10.58 1.45 12.16 2.68Z", low: true },
  { part: "dots", as: "line", d: "M9.37 4.63l-.06 .08M10.63 6.25l-.06 .08M5.73 9.28l-.06 .08M6.69 11.29l-.06 .08M8.18 7.76l-.06 .08", cut: true, stone: true },
]

/* It rattles. */
const motion: IconMotion = {
  nut: jiggle(8),
  dots: jiggle(8),
}

function PeanutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PeanutIcon }
