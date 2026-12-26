import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M1.75 7.5L9.6 2.9c.75-.45 1.4-.5 2.2-.15 1.7.8 2.7 2.4 2.7 4.75Z" },
  { part: "wedge", as: "body", d: "M1.5 7.5h13v4c0 1.65-.85 2.5-2.5 2.5h-3c0-1.1-.75-1.75-1.75-1.75S5.5 12.9 5.5 14H4c-1.65 0-2.5-.85-2.5-2.5Z", low: true, joined: true },
  { part: "holes", as: "body", d: "M11.9 10.6a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", cut: true, stone: true },
  { part: "holes", as: "line", d: "M4.5 10.25h.1", cut: true, stone: true },
]

/* The wedge drops and squashes a little. */
const motion: IconMotion = {
  top: settle(0.7),
  wedge: settle(0.5),
  holes: settle(0.5),
}

function CheeseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CheeseIcon }
