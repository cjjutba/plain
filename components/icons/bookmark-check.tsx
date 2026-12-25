import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ribbon", as: "body", d: "M6.25 1.5h3.5c1.85 0 2.75.9 2.75 2.75v9.2c0 .95-.9 1.4-1.7.85l-1.95-1.4c-.55-.4-1.15-.4-1.7 0l-1.95 1.4c-.8.55-1.7.1-1.7-.85v-9.2c0-1.85.9-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "line", d: "M5.9 6.91l1.42 1.42 2.78 -3.15", cut: true, stone: true },
]

/* The ribbon drops and the tick is drawn. */
const motion: IconMotion = {
  ribbon: settle(0.9),
  mark: draw({ delay: 80 }),
}

function BookmarkCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookmarkCheckIcon }
