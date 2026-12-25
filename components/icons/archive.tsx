import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lid", as: "body", d: "M3.25 1.75h9.5c.9 0 1.5 .6 1.5 1.5v.6c0 .95-.55 1.5-1.5 1.5h-9.5c-.94 0-1.5-.55-1.5-1.5v-.6c0-.9 .6-1.5 1.5-1.5Z", stone: true },
  { part: "box", as: "body", d: "M2.9 7.75h10.2v1.85c0 3-1.7 4.65-4.7 4.65h-.8c-3 0-4.7-1.65-4.7-4.65Z" },
  { part: "box", as: "line", d: "M6.6 10.4h2.8", cut: true },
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
