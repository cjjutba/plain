import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M4 4l1.7 1.7M12 4l-1.7 1.7M4 12l1.7-1.7M12 12l-1.7-1.7" },
  { part: "core", as: "body", d: "M11 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", joined: true, stone: true },
  { part: "ends", as: "dot", d: "M4.4 3a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
  { part: "ends", as: "dot", d: "M14.4 3a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
  { part: "ends", as: "dot", d: "M4.4 13a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
  { part: "ends", as: "dot", d: "M14.4 13a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
]

/* It reaches every corner. */
const motion: IconMotion = {
  core: pop(1.07),
  ends: pop(1.05, "8px 8px", { delay: 90 }),
}

function EdgeNetworkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EdgeNetworkIcon }
