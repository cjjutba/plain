import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pulse", as: "line", d: "M1.5 8h2.1c.45 0 .75-.2.9-.6l1.4-4c.2-.55.85-.55 1 0l2.45 8.6c.15.55.8.55 1 0l1.2-3.4c.15-.4.45-.6.9-.6h2.05", stone: true },
]

/* The pulse runs along the line. */
const motion: IconMotion = {
  pulse: draw({ duration: 760 }),
}

function ActivityIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ActivityIcon }
