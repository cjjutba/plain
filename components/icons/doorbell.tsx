import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M6.75 1.5h2.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-2.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "camera", as: "body", d: "M9.4 5.25a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", cut: true },
  { part: "button", as: "body", d: "M9.9 10.25a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z", cut: true, stone: true },
]

/* It is pressed. */
const motion: IconMotion = {
  case: settle(0.3),
  camera: settle(0.3),
  button: pop(0.75, "8px 10.25px"),
}

function DoorbellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DoorbellIcon }
