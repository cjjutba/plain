import { Icon, draw, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "body", d: "M5 2.25h6c1.95 0 3.25 1.3 3.25 3.25v3.75c0 2.84-1.66 4.5-4.5 4.5h-3.5c-2.83 0-4.5-1.66-4.5-4.5v-3.75c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "dot", as: "dot", d: "M3.69 5.4a1.21 1.21 0 1 0 2.42 0a1.21 1.21 0 1 0 -2.41 0Z", cut: true, stone: true },
  { part: "address", as: "line", d: "M7.75 5.4h3.4", cut: true },
]

/* The page loads. The dot blinks and the address is typed in. */
const motion: IconMotion = {
  dot: pop(0.2, "4.9px 5.4px"),
  address: draw(5, { delay: 80 }),
  window: settle(0.3),
}

function AppWindowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AppWindowIcon }
