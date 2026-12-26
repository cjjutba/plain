import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wheels", as: "body", d: "M5.95 11a2.35 2.35 0 1 1 -4.7 0a2.35 2.35 0 1 1 4.7 0Z", low: true },
  { part: "wheels", as: "body", d: "M14.75 11a2.35 2.35 0 1 1 -4.7 0a2.35 2.35 0 1 1 4.7 0Z", low: true, joined: true },
  { part: "body", as: "body", d: "M4.25 7.5c1.35-.6 2.6-.4 3.75.35.9-1.5 2.2-2.1 3.6-1.75l.4 1.35C10.6 8.5 9.9 9.6 9.75 11h-3.5C6.1 9.4 5.4 8.2 4.25 7.5Z", joined: true, stone: true },
  { part: "bar", as: "line", d: "M12.4 11l-1.75-7H9" },
]

/* It revs up. */
const motion: IconMotion = {
  wheels: settle(0.2),
  body: jiggle(3, "3.6px 11px"),
  bar: jiggle(3, "3.6px 11px"),
}

function MotorcycleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MotorcycleIcon }
