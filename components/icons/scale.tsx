import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stand", as: "line", d: "M8 1.5v13M5 14.5h6" },
  { part: "beam", as: "line", d: "M3 4.25c1.9 0 3.1-.9 5-.9s3.1.9 5 .9", joined: true },
  { part: "pans", as: "body", d: "M3.5 5L1.4 9.75a2.35 2.35 0 0 0 4.2 0Z", joined: true, stone: true },
  { part: "pans", as: "body", d: "M12.5 5l-2.1 4.75a2.35 2.35 0 0 0 4.2 0Z", joined: true, stone: true },
]

/* The scales tip and find their balance. */
const motion: IconMotion = {
  stand: settle(0.1),
  beam: swing(8, "8px 3.5px"),
  pans: swing(8, "8px 3.5px"),
}

function ScaleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScaleIcon }
