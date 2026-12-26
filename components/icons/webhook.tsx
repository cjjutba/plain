import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M7 5.75L4.75 9.97M9 5.75L11.25 9.97M6 12h4" },
  { part: "one", as: "body", d: "M10.25 3.75a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", joined: true, stone: true },
  { part: "two", as: "body", d: "M6 12a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", joined: true },
  { part: "three", as: "body", d: "M14.5 12a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", joined: true },
]

/* The event is passed on from one to the next. */
const motion: IconMotion = {
  one: pop(1.08, "8px 3.75px"),
  two: pop(1.08, "3.75px 12px", { delay: 140 }),
  three: pop(1.08, "12.25px 12px", { delay: 240 }),
}

function WebhookIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WebhookIcon }
