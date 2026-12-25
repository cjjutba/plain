import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M5.52 3.62C5.66 3.08 6.09 2.75 6.65 2.75L9.35 2.75C9.91 2.75 10.34 3.08 10.48 3.62L11.35 6.92C11.44 7.28 11.27 7.5 10.9 7.5L5.1 7.5C4.73 7.5 4.56 7.28 4.65 6.92Z", stone: true },
  { part: "bars", as: "body", d: "M2.39 9.27C2.52 8.79 2.9 8.5 3.4 8.5L5.3 8.5C5.8 8.5 6.18 8.79 6.32 9.27L7.34 12.92C7.44 13.28 7.27 13.5 6.9 13.5L1.85 13.5C1.48 13.5 1.31 13.28 1.41 12.92Z", low: true },
  { part: "bars", as: "body", d: "M9.68 9.27C9.82 8.79 10.2 8.5 10.7 8.5L12.6 8.5C13.1 8.5 13.48 8.79 13.61 9.27L14.59 12.92C14.69 13.28 14.52 13.5 14.15 13.5L9.1 13.5C8.73 13.5 8.56 13.28 8.66 12.92Z", low: true },
]

/* The top bar drops into place. */
const motion: IconMotion = {
  top: hop(0.9, "8px 7.5px"),
  bars: settle(0.3, { delay: 180 }),
}

function GoldBarsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GoldBarsIcon }
