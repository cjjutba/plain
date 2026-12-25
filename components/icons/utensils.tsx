import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fork", as: "line", d: "M2.5 1.5v3.25a2.5 2.5 0 0 0 5 0V1.5M5 1.5v13" },
  { part: "knife", as: "body", d: "M12.5 1.5v8h-1.25c-.95 0-1.5-.5-1.5-1.4 0-3.3 1.1-5.7 2.75-6.6Z", stone: true },
  { part: "knife", as: "line", d: "M12.5 9v5.5", stone: true },
]

/* The fork and the knife clink. */
const motion: IconMotion = {
  fork: swing(8, "5px 14px"),
  knife: swing(-8, "12.5px 14px"),
}

function UtensilsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UtensilsIcon }
