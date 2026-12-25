import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "body", d: "M7.34 2.46C7.75 1.55 8.25 1.55 8.66 2.46L9.75 4.87C9.98 5.38 10.46 5.73 11.01 5.79L13.64 6.08C14.62 6.18 14.78 6.66 14.04 7.33L12.09 9.11C11.68 9.48 11.49 10.05 11.61 10.59L12.14 13.18C12.34 14.15 11.94 14.45 11.08 13.96L8.78 12.65C8.3 12.37 7.7 12.37 7.22 12.65L4.92 13.96C4.06 14.45 3.66 14.15 3.86 13.18L4.39 10.59C4.51 10.05 4.32 9.48 3.91 9.11L1.96 7.33C1.22 6.66 1.38 6.18 2.36 6.08L4.99 5.79C5.54 5.73 6.02 5.38 6.25 4.87Z", low: true },
  { part: "dots", as: "line", d: "M8 5.5h.1M8 9h.1M5.4 7.6h.1M10.5 7.6h.1M6.2 11h.1M9.7 11h.1", cut: true, stone: true },
]

/* It curls its arms. */
const motion: IconMotion = {
  star: swing(12, "8px 8.6px"),
  dots: swing(12, "8px 8.6px"),
}

function StarfishIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StarfishIcon }
