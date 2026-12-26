import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M5.52 3.37C5.66 2.83 6.09 2.5 6.65 2.5L9.35 2.5C9.91 2.5 10.34 2.83 10.48 3.37L11.35 6.67C11.44 7.03 11.27 7.25 10.9 7.25L5.1 7.25C4.73 7.25 4.56 7.03 4.65 6.67Z", stone: true },
  { part: "bars", as: "body", d: "M2.39 9.52C2.52 9.04 2.9 8.75 3.4 8.75L5.3 8.75C5.8 8.75 6.18 9.04 6.32 9.52L7.34 13.17C7.44 13.53 7.27 13.75 6.9 13.75L1.85 13.75C1.48 13.75 1.31 13.53 1.41 13.17Z", low: true },
  { part: "bars", as: "body", d: "M9.68 9.52C9.82 9.04 10.2 8.75 10.7 8.75L12.6 8.75C13.1 8.75 13.48 9.04 13.61 9.52L14.59 13.17C14.69 13.53 14.52 13.75 14.15 13.75L9.1 13.75C8.73 13.75 8.56 13.53 8.66 13.17Z", low: true },
]

/* The top bar drops into place. */
const motion: IconMotion = {
  top: hop(0.9, "8px 7.25px"),
  bars: settle(0.3, { delay: 230 }),
}

function GoldBarsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GoldBarsIcon }
