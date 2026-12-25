import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "web", as: "body", d: "M7.27 2.03C7.72 1.7 8.28 1.7 8.73 2.03L13.83 5.74C14.29 6.07 14.46 6.59 14.28 7.12L12.33 13.13C12.16 13.66 11.71 13.98 11.16 13.98L4.84 13.98C4.29 13.98 3.84 13.66 3.67 13.13L1.72 7.12C1.54 6.59 1.71 6.07 2.17 5.74Z", low: true },
  { part: "mark", as: "body", d: "M7.53 4.52C7.82 4.2 8.19 4.18 8.51 4.48L11.09 6.92C11.41 7.22 11.5 7.64 11.33 8.04L10.17 10.76C10 11.16 9.63 11.41 9.2 11.43L5.9 11.57C5.47 11.59 5.19 11.33 5.17 10.9L5.03 8C5.01 7.57 5.18 7.1 5.47 6.78Z", cut: true, stone: true },
]

/* The shape spreads out. */
const motion: IconMotion = {
  web: settle(0.3),
  mark: pop(0.7, "8px 8.4px"),
}

function RadarChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RadarChartIcon }
