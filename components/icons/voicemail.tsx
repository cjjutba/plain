import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tape", as: "line", d: "M4.5 11h7" },
  { part: "left", as: "line", d: "M7.5 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z" },
  { part: "right", as: "line", d: "M14.5 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", stone: true },
]

/* The two reels shrink and spring back, one after the other. */
const motion: IconMotion = {
  tape: settle(0.4),
  left: pop(0.86, "4.5px 8px"),
  right: pop(0.86, "11.5px 8px", { delay: 70 }),
}

function VoicemailIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VoicemailIcon }
