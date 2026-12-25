import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M7.54 2.27C7.82 1.79 8.18 1.79 8.46 2.27L10.14 5.07C10.3 5.34 10.21 5.5 9.9 5.5L6.1 5.5C5.79 5.5 5.7 5.34 5.86 5.07Z", stone: true },
  { part: "middle", as: "body", d: "M4.7 7.19C4.86 6.92 5.14 6.75 5.45 6.75L10.55 6.75C10.86 6.75 11.14 6.92 11.3 7.19L12.5 9.31C12.66 9.58 12.56 9.75 12.25 9.75L3.75 9.75C3.44 9.75 3.34 9.58 3.5 9.31Z", low: true },
  { part: "bottom", as: "body", d: "M2.23 11.71C2.46 11.27 2.9 11 3.4 11L12.6 11C13.1 11 13.54 11.27 13.77 11.71L14.73 13.54C14.96 13.98 14.8 14.25 14.3 14.25L1.7 14.25C1.2 14.25 1.04 13.98 1.27 13.54Z", low: true },
]

/* The levels stack up. */
const motion: IconMotion = {
  top: nudge(0, -0.8),
  middle: nudge(0, -0.4),
  bottom: settle(0.2),
}

function PyramidChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PyramidChartIcon }
