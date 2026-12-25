import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cabinet", as: "body", d: "M4.5 1.5h7c1.2 0 1.75.55 1.75 1.75V6.5L12 8.5l1.5 2v4H2.5v-4l1.5-2-1.25-2V3.25c0-1.2.55-1.75 1.75-1.75Z", low: true },
  { part: "screen", as: "body", d: "M6 3.5h4c.47 0 .75 .29 .75 .75v2c0 .47-.29 .75-.75 .75h-4c-.46 0-.75-.29-.75-.75v-2c0-.46 .29-.75 .75-.75Z", cut: true, stone: true },
  { part: "controls", as: "line", d: "M6 10.5h.1M8.5 10.5h1.75", cut: true },
]

/* The screen lights up. */
const motion: IconMotion = {
  cabinet: settle(0.2),
  screen: pop(1.1, "8px 5.25px"),
  controls: settle(0.5),
}

function ArcadeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArcadeIcon }
