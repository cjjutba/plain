import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M4.75 2.75h5.5c1.8 0 3 1.2 3 3v3.75c0 2.99-1.76 4.75-4.75 4.75h-2c-2.99 0-4.75-1.76-4.75-4.75v-3.75c0-1.8 1.2-3 3-3Z" },
  { part: "pen", as: "body", d: "M11.9 1.95c.75-.75 1.8-.75 2.45-.1.65.65.65 1.7-.1 2.45L9.9 8.65c-.45.45-.95.7-1.6.8l-.85.15c-.55.1-.95-.3-.85-.85l.15-.85c.1-.65.35-1.15.8-1.6Z", over: true, stone: true },
]

/* The pen makes a short stroke on the page and lifts off. */
const motion: IconMotion = {
  pen: nudge(-1.4, 1.4),
  page: settle(0.35, { delay: 200 }),
}

function SquarePenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquarePenIcon }
