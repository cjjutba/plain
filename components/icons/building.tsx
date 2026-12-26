import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M5.75 1.5h4.5c1.4 0 2.25 .86 2.25 2.25v9.75c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-9.75c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "windows", as: "dot", d: "M6.95 5a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "windows", as: "dot", d: "M10.45 5a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "windows", as: "dot", d: "M6.95 8a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "windows", as: "dot", d: "M10.45 8a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "door", as: "body", d: "M6.5 14.5v-2.25c0-.95.55-1.5 1.5-1.5s1.5.55 1.5 1.5v2.25Z", cut: true, joined: true, stone: true },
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
