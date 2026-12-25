import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tooth", as: "body", d: "M8 2.9C9 2.2 10 1.75 11 1.75C13.1 1.75 14.1 3.3 14.1 5.2C14.1 7 13.2 8.1 12.8 9.6C12.35 11.3 12.4 14.5 10.9 14.5C9.3 14.5 9.9 10.2 8 10.2C6.1 10.2 6.7 14.5 5.1 14.5C3.6 14.5 3.65 11.3 3.2 9.6C2.8 8.1 1.9 7 1.9 5.2C1.9 3.3 2.9 1.75 5 1.75C6 1.75 7 2.2 8 2.9Z", low: true },
  { part: "shine", as: "line", d: "M5.75 4.25c-.85 0-1.35.5-1.35 1.35", cut: true, stone: true },
]

/* It wiggles and shines. */
const motion: IconMotion = {
  tooth: swing(8, "8px 13px"),
  shine: swing(8, "8px 13px", { delay: 40 }),
}

function ToothIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ToothIcon }
