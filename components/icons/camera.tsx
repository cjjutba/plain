import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "camera", as: "body", d: "M5.7 3.4c.35-.7.95-1.15 1.7-1.15h1.2c.75 0 1.35.45 1.7 1.15.2.4.5.6.95.6 1.7.1 2.75 1.2 2.75 2.9v2.1c0 3-1.75 4.75-4.75 4.75h-2.5C3.75 13.75 2 12 2 9V6.9C2 5.2 3.05 4.1 4.75 4c.45 0 .75-.2.95-.6Z" },
  { part: "lens", as: "line", d: "M8 6.25c-1.4 0-2.4 1-2.4 2.4s1 2.4 2.4 2.4 2.4-1 2.4-2.4-1-2.4-2.4-2.4Z", cut: true, stone: true },
]

/* The lens shuts and opens, and the body gives with the click. */
const motion: IconMotion = {
  lens: pop(0.35, "8px 8.65px"),
  camera: settle(0.5, { delay: 90 }),
}

function CameraIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CameraIcon }
