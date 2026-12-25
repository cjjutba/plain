import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M2.5 5.5h11v5c0 2-1 3-3 3h-5c-2 0-3-1-3-3Z", low: true },
  { part: "box", as: "line", d: "M6.5 8.5h3", cut: true },
  { part: "lid", as: "body", d: "M2.5 2.5h11c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-11c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", over: true, stone: true },
]

/* The lid tips up, drops back on and the box takes the knock. */
const motion: IconMotion = {
  lid: tip(-10, "2px 5.5px"),
  box: settle(0.5, { delay: 330 }),
}

function ArchiveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArchiveIcon }
