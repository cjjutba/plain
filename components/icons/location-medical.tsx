import { Icon, beat, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pin", as: "body", d: "M8 1.5C11.3 1.5 13.5 3.7 13.5 6.9C13.5 9.7 11.3 11.9 9.1 13.9C8.7 14.3 8.35 14.5 8 14.5C7.65 14.5 7.3 14.3 6.9 13.9C4.7 11.9 2.5 9.7 2.5 6.9C2.5 3.7 4.7 1.5 8 1.5Z", low: true },
  { part: "mark", as: "line", d: "M8 4.9v4M6 6.9h4", cut: true, stone: true },
]

/* It is close by. */
const motion: IconMotion = {
  pin: hop(0.9, "8px 14px"),
  mark: beat("8px 6.9px"),
}

function LocationMedicalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LocationMedicalIcon }
