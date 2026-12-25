import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 1.75C8.7 1.75 9.2 2 9.75 2.45L13.1 5.3C13.75 5.85 14 6.4 14 7.2L14 11.5C14 13.35 13.1 14.25 11.25 14.25L8 14.25L4.75 14.25C2.9 14.25 2 13.35 2 11.5L2 7.2C2 6.4 2.25 5.85 2.9 5.3L6.25 2.45C6.8 2 7.3 1.75 8 1.75Z", low: true },
  { part: "mark", as: "line", d: "M9.72 7.47c-.25-.66-.86-1.02-1.68-1.02c-.98 0-1.68 .45-1.68 1.19c0 1.68 3.36 .82 3.36 2.5c0 .78-.7 1.23-1.72 1.23c-.86 0-1.52-.37-1.76-1.07M8 5.54l0 .9M8 11.36l0 .9", cut: true, stone: true },
]

/* What is it worth? */
const motion: IconMotion = {
  house: settle(0.4),
  mark: stretch(0.3, "8px 9px"),
}

function HouseDollarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HouseDollarIcon }
