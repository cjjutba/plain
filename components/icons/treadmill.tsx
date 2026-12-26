import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M12.25 11.5L10.5 3.25H7.25" },
  { part: "belt", as: "body", d: "M2.85 11.5h10.3c.84 0 1.35 .51 1.35 1.35v.05c0 .84-.51 1.35-1.35 1.35h-10.3c-.84 0-1.35-.51-1.35-1.35v-.05c0-.84 .51-1.35 1.35-1.35Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M4.25 9.25H7M3 6.75h2.5", stone: true },
]

/* The belt runs. */
const motion: IconMotion = {
  frame: settle(0.1),
  belt: settle(0.1),
  mark: nudge(-1.4, 0),
}

function TreadmillIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TreadmillIcon }
