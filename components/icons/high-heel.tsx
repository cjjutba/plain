import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shoe", as: "body", d: "M2.4 3.1c.6-.6 1.4-.45 1.9.35 1.9 3.1 3.9 5.1 7.2 5.7 2 .4 3 1.3 3 2.6 0 .5-.3.75-.8.75h-3.6c-1.05 0-1.85-.35-2.55-1.1L4.6 8.5c-.4 0-.75.1-1.1.25C2.4 7.6 1.4 5 1.75 4c.1-.35.35-.6.65-.9Z", low: true, joined: true },
  { part: "heel", as: "line", d: "M3.4 8.75L3.1 12.75", stone: true },
]

/* The heel clicks on the floor. */
const motion: IconMotion = {
  shoe: swing(-9, "13px 12.5px"),
  heel: swing(-9, "13px 12.5px"),
}

function HighHeelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HighHeelIcon }
