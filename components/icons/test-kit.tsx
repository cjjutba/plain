import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M7 1l2 0c1.55 0 2.5 .95 2.5 2.5l0 9c0 1.55-.95 2.5-2.5 2.5l-2 0c-1.55 0-2.5-.95-2.5-2.5l0-9c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "window", as: "line", d: "M7.25 3.25l1.5 0c.62 0 1 .38 1 1l0 3.25c0 .62-.38 1-1 1l-1.5 0c-.62 0-1-.38-1-1l0-3.25c0-.62 .38-1 1-1Z", cut: true, lined: true },
  { part: "one", as: "line", d: "M8 5l.1 0", cut: true, stone: true },
  { part: "two", as: "line", d: "M8 6.75l.1 0", cut: true, stone: true },
  { part: "well", as: "line", d: "M8 11.75l.1 0", cut: true },
]

/* The second line shows up. */
const motion: IconMotion = {
  case: settle(0.2),
  window: settle(0.2),
  one: settle(0.2),
  two: pop(0.1, "8.05px 6.75px"),
  well: settle(0.2),
}

function TestKitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TestKitIcon }
