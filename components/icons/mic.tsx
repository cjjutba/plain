import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M7.85 1.6h.3c1.56 0 2.6 1.04 2.6 2.6v3.1c0 1.7-1 2.7-2.7 2.7h-.1c-1.7 0-2.7-1-2.7-2.7v-3.1c0-1.56 1.04-2.6 2.6-2.6Z" },
  { part: "glint", as: "line", d: "M8 4.3v1.3", cut: true },
  { part: "stand", as: "line", d: "M2.9 8.1c.3 2.75 2.1 4.3 5.1 4.3s4.8-1.55 5.1-4.3M8 12.6v1.7", stone: true },
]

/* The head jumps with the voice, less each time, and lands back in the stand. */
const motion: IconMotion = {
  head: hop(1.3, "8px 10px"),
  glint: hop(1.3, "8px 10px"),
  stand: settle(0.5, { delay: 260 }),
}

function MicIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MicIcon }
