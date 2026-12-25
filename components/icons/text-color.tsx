import { Icon, hop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M4 10l3.65-8h.7L12 10M5.4 7h5.2" },
  { part: "mark", as: "body", d: "M2.7 11.75h10.6c.74 0 1.2 .46 1.2 1.2v.35c0 .74-.46 1.2-1.2 1.2h-10.6c-.74 0-1.2-.46-1.2-1.2v-.35c0-.74 .46-1.2 1.2-1.2Z", stone: true },
]

/* The colour is changed. */
const motion: IconMotion = {
  letter: hop(0.9, "8px 10px"),
  mark: stretch(0.7, "1.5px 13px"),
}

function TextColorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextColorIcon }
