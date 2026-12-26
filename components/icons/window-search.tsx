import { Icon, drift, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "body", d: "M4 2h8c1.55 0 2.5 .95 2.5 2.5v7c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-7c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "bar", as: "line", d: "M1.75 5.5h12.5", cut: true },
  { part: "mark", as: "line", d: "M9.25 9.35a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0ZM8.8 10.65l1.4 1.4", cut: true, stone: true },
]

/* It looks something up. */
const motion: IconMotion = {
  window: settle(0.2),
  bar: settle(0.2),
  mark: drift(0.7),
}

function WindowSearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindowSearchIcon }
