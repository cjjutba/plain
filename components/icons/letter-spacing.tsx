import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sides", as: "line", d: "M1.5 2v12M14.5 2v12" },
  { part: "letter", as: "line", d: "M5 11.5l2.75-7.5h.5L11 11.5M5.9 9.1h4.2", stone: true },
]

/* The letters move apart. */
const motion: IconMotion = {
  sides: stretch(1.08),
  letter: settle(0.4),
}

function LetterSpacingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LetterSpacingIcon }
