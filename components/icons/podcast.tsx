import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "far", as: "line", d: "M3.6 12.2A6.25 6.25 0 1 1 12.4 12.2" },
  { part: "near", as: "line", d: "M5.4 9.75a3.5 3.5 0 1 1 5.2 0" },
  { part: "voice", as: "body", d: "M9 7.5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "stand", as: "body", d: "M7.75 10.75h.5c.8 0 1.2.45 1.1 1.25l-.2 1.65c-.05.55-.4.85-.95.85h-.4c-.55 0-.9-.3-.95-.85L6.65 12c-.1-.8.3-1.25 1.1-1.25Z", stone: true },
]

/* The waves spread out from the voice. */
const motion: IconMotion = {
  far: pop(1.07, "8px 7.5px", { delay: 80 }),
  near: pop(1.12, "8px 7.5px"),
  voice: pop(1.3, "8px 7.5px"),
  stand: settle(-0.6),
}

function PodcastIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PodcastIcon }
