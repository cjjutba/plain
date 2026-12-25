import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M7.9 1.5h.2c1.53 0 2.55 1.02 2.55 2.55v2.5c0 1.67-.98 2.65-2.65 2.65h0c-1.67 0-2.65-.98-2.65-2.65v-2.5c0-1.53 1.02-2.55 2.55-2.55Z" },
  { part: "stand", as: "line", d: "M2.4 7.6c.25 3 2.3 4.7 5.6 4.7s5.35-1.7 5.6-4.7M8 12.3v2.2", stone: true },
]

/* The head jumps with the voice, less each time, and lands back in the stand. */
const motion: IconMotion = {
  head: hop(1.3, "8px 9px"),
  stand: settle(0.5, { delay: 260 }),
}

function MicIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MicIcon }
