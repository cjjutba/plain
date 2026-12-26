import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tape", as: "line", d: "M4.5 11h7" },
  { part: "left", as: "line", d: "M7.5 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", joined: true },
  { part: "right", as: "line", d: "M14.5 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", joined: true, stone: true },
]

/* The two reels shrink and spring back, one after the other. */
const motion: IconMotion = {
  left: pop(0.86, "4.5px 11px"),
  right: pop(0.86, "11.5px 11px", { delay: 100 }),
}

function VoicemailIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VoicemailIcon }
