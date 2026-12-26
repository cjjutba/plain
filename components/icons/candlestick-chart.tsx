import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wicks", as: "line", d: "M4 1.5v2.75M4 10.25v2.25" },
  { part: "one", as: "body", d: "M3.5 4.25h1c.62 0 1 .38 1 1v4c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-4c0-.62 .38-1 1-1Z", low: true, joined: true },
  { part: "wickb", as: "line", d: "M12 3.5v2.25M12 11.75v2.75" },
  { part: "two", as: "body", d: "M11.5 5.75h1c.62 0 1 .38 1 1v4c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-4c0-.62 .38-1 1-1Z", joined: true, stone: true },
  { part: "mid", as: "line", d: "M8 6v4" },
]

/* The candles move up and down with the market. */
const motion: IconMotion = {
  wicks: nudge(0, -1),
  one: nudge(0, -1),
  wickb: nudge(0, 1, { delay: 60 }),
  two: nudge(0, 1, { delay: 60 }),
  mid: stretchY(0.6, "8px 8px", { delay: 30 }),
}

function CandlestickChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CandlestickChartIcon }
