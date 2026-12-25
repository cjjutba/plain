import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "mark", as: "body", d: "M11.54 7.87C11.67 7.58 11.83 7.58 11.96 7.87L12.53 9.15C12.59 9.29 12.73 9.39 12.89 9.41L14.28 9.56C14.6 9.59 14.65 9.74 14.41 9.95L13.37 10.89C13.25 11 13.2 11.16 13.23 11.32L13.52 12.69C13.59 13 13.46 13.09 13.19 12.93L11.97 12.23C11.83 12.15 11.67 12.15 11.53 12.23L10.31 12.93C10.04 13.09 9.91 13 9.98 12.69L10.27 11.32C10.3 11.16 10.25 11 10.13 10.89L9.09 9.95C8.85 9.74 8.9 9.59 9.22 9.56L10.61 9.41C10.77 9.39 10.91 9.29 10.97 9.15Z", stone: true },
]

/* The star twinkles. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: turn(72, "11.75px 10.6px"),
}

function ListStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListStarIcon }
