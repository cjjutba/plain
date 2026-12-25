import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M6.25 5h2.6c1 0 1.65.55 1.65 1.45S9.85 7.9 8.85 7.9H6.25M8.85 7.9c1.15 0 1.9.6 1.9 1.55S10 11 8.85 11H6.25V5M7.25 5V3.9M8.9 5V3.9M7.25 12.1V11M8.9 12.1V11", cut: true, stone: true },
]

/* The coin turns over. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function BitcoinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BitcoinIcon }
