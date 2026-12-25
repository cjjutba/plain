import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 1.75C8.7 1.75 9.2 2 9.75 2.45L13.1 5.3C13.75 5.85 14 6.4 14 7.2L14 11.5C14 13.35 13.1 14.25 11.25 14.25L8 14.25L4.75 14.25C2.9 14.25 2 13.35 2 11.5L2 7.2C2 6.4 2.25 5.85 2.9 5.3L6.25 2.45C6.8 2 7.3 1.75 8 1.75Z", low: true },
  { part: "mark", as: "body", d: "M8 7.18C8.25 6.65 8.74 6.34 9.26 6.34C10.1 6.34 10.73 7.01 10.73 7.91C10.73 9.17 9.76 10.22 8.38 11.1C8.25 11.19 8.13 11.23 8 11.23C7.87 11.23 7.75 11.19 7.62 11.1C6.24 10.22 5.27 9.17 5.27 7.91C5.27 7.01 5.9 6.34 6.74 6.34C7.27 6.34 7.75 6.65 8 7.18Z", cut: true, stone: true },
]

/* The heart beats. */
const motion: IconMotion = {
  house: settle(0.4),
  mark: beat("8px 8.75px"),
}

function HouseHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HouseHeartIcon }
