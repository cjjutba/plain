import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M5.75 1.75h4.5c1.8 0 3 1.2 3 3v7c0 1.58-.92 2.5-2.5 2.5h-5.5c-1.57 0-2.5-.92-2.5-2.5v-7c0-1.8 1.2-3 3-3Z" },
  { part: "windows", as: "dot", d: "M4.95 5.4a.95 .95 0 1 0 1.9 0a.95 .95 0 1 0 -1.9 0Z", cut: true },
  { part: "windows", as: "dot", d: "M9.15 5.4a.95 .95 0 1 0 1.9 0a.95 .95 0 1 0 -1.9 0Z", cut: true },
  { part: "door", as: "line", d: "M6.4 14v-2.1c0-1 .6-1.65 1.6-1.65s1.6.65 1.6 1.65V14", cut: true, stone: true },
]

/* It sinks into the ground and springs back up to its full height. */
const motion: IconMotion = {
  house: stretchY(0.8, "8px 14.25px"),
  windows: stretchY(0.8, "8px 14.25px", { delay: 40 }),
  door: stretchY(0.9, "8px 14.25px"),
}

function BuildingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BuildingIcon }
