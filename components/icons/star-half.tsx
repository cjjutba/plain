import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "line", d: "M7.55 2.36C7.83 1.7 8.17 1.7 8.45 2.36L9.73 5.34C9.88 5.68 10.2 5.91 10.57 5.94L13.8 6.24C14.51 6.3 14.61 6.63 14.08 7.1L11.64 9.24C11.36 9.48 11.24 9.86 11.32 10.22L12.04 13.38C12.19 14.08 11.92 14.28 11.3 13.92L8.52 12.26C8.2 12.07 7.8 12.07 7.48 12.26L4.7 13.92C4.08 14.28 3.81 14.08 3.96 13.38L4.68 10.22C4.76 9.86 4.64 9.48 4.36 9.24L1.92 7.1C1.39 6.63 1.49 6.3 2.2 6.24L5.43 5.94C5.8 5.91 6.12 5.68 6.27 5.34Z", low: true },
  { part: "mark", as: "body", d: "M7.55 2.36L6.27 5.34C6.12 5.68 5.8 5.91 5.43 5.94L2.2 6.24C1.49 6.3 1.39 6.63 1.92 7.1L4.36 9.24C4.64 9.48 4.76 9.86 4.68 10.22L3.96 13.38C3.81 14.08 4.08 14.28 4.7 13.92L7.48 12.26C7.64 12.17 7.82 12.12 8 12.12V1.87C7.83 1.87 7.67 2.05 7.55 2.36Z", stone: true },
]

/* Half a star more. */
const motion: IconMotion = {
  star: settle(0.3),
  mark: stretch(0.6, "8px 8px"),
}

function StarHalfIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StarHalfIcon }
