import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "speaker", as: "body", d: "M6.6 2.9c1-.8 2.05-.3 2.05 1v8.2c0 1.3-1.05 1.8-2.05 1l-1.5-1.2c-.35-.3-.75-.4-1.2-.4h-.2c-1.45 0-2.2-1.1-2.2-3.5s.75-3.5 2.2-3.5h.2c.45 0 .85-.1 1.2-.4Z" },
  { part: "near", as: "line", d: "M11 6.3c.45 1.15.45 2.25 0 3.4", stone: true },
  { part: "far", as: "line", d: "M13.35 4.6c1 2.25 1 4.55 0 6.8", stone: true },
]

/* The sound goes out from the speaker, one wave after the other. */
const motion: IconMotion = {
  speaker: pop(0.93, "4px 8px"),
  near: nudge(0.9, 0, { delay: 60 }),
  far: nudge(1.1, 0, { delay: 130 }),
}

function VolumeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VolumeIcon }
