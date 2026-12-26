import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tank", as: "body", d: "M3.75 1.5h1.5c.78 0 1.25 .48 1.25 1.25v5.25h-4v-5.25c0-.77 .48-1.25 1.25-1.25Z", joined: true, stone: true },
  { part: "bowl", as: "body", d: "M2.5 8h10.75c.5 0 .75.25.7.75-.2 1.9-1.4 3.1-3.45 3.4v1.35c0 .65-.35 1-1 1H6c-.65 0-1-.35-1-1V12C3.4 11.3 2.5 10 2.5 8Z", low: true },
]

/* The tank and the bowl sink a little and come back up. */
const motion: IconMotion = {
  tank: settle(0.3),
  bowl: settle(0.6),
}

function ToiletIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ToiletIcon }
