import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cup", as: "body", d: "M3.9 5h8.2l-.75 7.5c-.15 1.3-.8 2-2.1 2h-2.5c-1.3 0-1.95-.7-2.1-2Z", low: true, joined: true },
  { part: "sleeve", as: "line", d: "M4.4 8h7.2M4.75 11.5h6.5", cut: true, stone: true },
  { part: "lid", as: "body", d: "M3.93 2.6C4.22 1.92 4.86 1.5 5.6 1.5L10.4 1.5C11.14 1.5 11.78 1.92 12.07 2.6L12.78 4.26C12.98 4.72 12.8 5 12.3 5L3.7 5C3.2 5 3.02 4.72 3.22 4.26Z", over: true },
]

/* It wobbles and stands still again. */
const wobbling = swing(6, "8px 14.5px")
const motion: IconMotion = {
  cup: wobbling,
  lid: wobbling,
  sleeve: wobbling,
}

function CoffeeToGoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoffeeToGoIcon }
