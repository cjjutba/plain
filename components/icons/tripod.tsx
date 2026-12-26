import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "camera", as: "body", d: "M6 1.5h4c1.09 0 1.75 .67 1.75 1.75v1.5c0 1.09-.66 1.75-1.75 1.75h-4c-1.08 0-1.75-.66-1.75-1.75v-1.5c0-1.08 .67-1.75 1.75-1.75Z", joined: true, stone: true },
  { part: "camera", as: "dot", d: "M9.1 4a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", cut: true },
  { part: "legs", as: "line", d: "M8 6.5v8M7.4 8L3.5 14.5M8.6 8l3.9 6.5" },
]

/* It stands firm. */
const motion: IconMotion = {
  camera: swing(6, "8px 6.5px"),
  legs: settle(0.2),
}

function TripodIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TripodIcon }
