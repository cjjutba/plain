import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "straps", as: "line", d: "M4 6.25H3.25C2 6.25 1.5 7 1.5 8c0 1.4.9 2.25 2.75 2.4M12 6.25h.75C14 6.25 14.5 7 14.5 8c0 1.4-.9 2.25-2.75 2.4" },
  { part: "mask", as: "body", d: "M8 3C9.2 3 10.2 3.4 11.2 3.8C11.75 4 12 4.4 12 5L12 9C12 11.4 10 13 8 13C6 13 4 11.4 4 9L4 5C4 4.4 4.25 4 4.8 3.8C5.8 3.4 6.8 3 8 3Z", low: true, joined: true },
  { part: "folds", as: "line", d: "M6 6.75h4M6 9.25h4", cut: true, stone: true },
]

/* The mask is pulled on. */
const breathing = pop(0.97)
const motion: IconMotion = {
  straps: stretch(1.03),
  mask: breathing,
  folds: [breathing, pop(0.92)],
}

function FaceMaskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FaceMaskIcon }
