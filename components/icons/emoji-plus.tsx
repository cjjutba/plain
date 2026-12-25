import { Icon, settle, stretch, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M9 3.35A5.75 5.75 0 1 0 12.65 7H12C10 7 9 6 9 4Z", low: true },
  { part: "eyes", as: "line", d: "M5.2 7.6h.1M8.7 7.6h.1", cut: true },
  { part: "mouth", as: "line", d: "M4.75 10.35c1.15 1.4 3.35 1.4 4.5 0", cut: true },
  { part: "mark", as: "line", d: "M12.75 1.35v3.8M10.85 3.25h3.8", stone: true },
]

/* A smile is added. */
const motion: IconMotion = {
  face: settle(0.4),
  eyes: settle(0.4),
  mouth: stretch(1.12, "7px 10.3px"),
  mark: turn(90, "12.75px 3.25px"),
}

function EmojiPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EmojiPlusIcon }
