import { Icon, drift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "balloon", as: "body", d: "M8 1.5C11 1.5 13.25 3.5 13.25 6.35C13.25 8.5 11.5 9.6 10 11L8 11L6 11C4.5 9.6 2.75 8.5 2.75 6.35C2.75 3.5 5 1.5 8 1.5Z", low: true, joined: true },
  { part: "stripe", as: "line", d: "M6.6 10.75C5.4 7.6 5.6 4 8 1.75c2.4 2.25 2.6 5.85 1.4 9", cut: true },
  { part: "basket", as: "body", d: "M6.3 12.5h3.4c.19 0 .3 .11 .3 .3v.95c0 .62-.38 1-1 1h-2c-.62 0-1-.38-1-1v-.95c0-.19 .11-.3 .3-.3Z", stone: true },
]

/* It drifts on the wind. */
const motion: IconMotion = {
  balloon: drift(0.8),
  stripe: drift(0.8),
  basket: drift(0.8, { delay: 60 }),
}

function HotAirBalloonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HotAirBalloonIcon }
