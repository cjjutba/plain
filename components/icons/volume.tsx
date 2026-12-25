import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "speaker", as: "body", d: "M6.1 3.1c.95-.75 1.9-.3 1.9.9v8c0 1.2-.95 1.65-1.9.9L4.3 11.45c-.35-.3-.7-.45-1.15-.45C2 11 1.5 10.4 1.5 9.35v-2.7C1.5 5.6 2 5 3.15 5c.45 0 .8-.15 1.15-.45Z" },
  { part: "near", as: "line", d: "M10.5 6c.75 1.25.75 2.75 0 4", low: true, stone: true },
  { part: "far", as: "line", d: "M12.75 4c1.5 2.5 1.5 5.5 0 8", low: true, stone: true },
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
