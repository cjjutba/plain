import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M1.75 14.25h12.5", stone: true },
  { part: "dots", as: "line", d: "M14.25 11.05l0-.1M14.25 8l0-.1M14.25 4.75l0-.1M1.75 11.05l0-.1M1.75 8l0-.1M1.75 4.75l0-.1M11.25 1.75l-.1 0M8 1.75l-.1 0M4.75 1.75l-.1 0M14.25 1.75l-.1 0M1.75 1.75l-.1 0M8 11.05l0-.1M8 8l-.1 0M8 4.75l0-.1M11.25 8l-.1 0M4.75 8l-.1 0" },
]

/* The line is drawn. */
const motion: IconMotion = {
  mark: stretch(0.5),
  dots: settle(0.2),
}

function BorderBottomIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BorderBottomIcon }
