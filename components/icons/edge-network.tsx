import { Icon, beat, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M4 4l1.9 1.9M12 4l-1.9 1.9M4 12l1.9-1.9M12 12l-1.9-1.9" },
  { part: "core", as: "body", d: "M11 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", stone: true },
  { part: "ends", as: "dot", d: "M4.4 3a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
  { part: "ends", as: "dot", d: "M14.4 3a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
  { part: "ends", as: "dot", d: "M4.4 13a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
  { part: "ends", as: "dot", d: "M14.4 13a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
]

/* It reaches every corner. */
const motion: IconMotion = {
  links: settle(0.1),
  core: beat(),
  ends: pop(1.06),
}

function EdgeNetworkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EdgeNetworkIcon }
